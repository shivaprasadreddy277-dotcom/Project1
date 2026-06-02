'use client';

import { useState, useEffect, useRef } from 'react';
import { getTopics } from '@/lib/store';

interface GraphNode {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  name: string;
  color: string;
  radius: number;
  parentId: string | null;
}

interface Edge {
  source: string;
  target: string;
}

function getInitialHasTopics(): boolean {
  if (typeof window === 'undefined') return false;
  return getTopics().length > 0;
}

export default function KnowledgeGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const nodesRef = useRef<GraphNode[]>([]);
  const edgesRef = useRef<Edge[]>([]);
  const draggingRef = useRef<string | null>(null);
  const hoveredRef = useRef<string | null>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 500 });
  const [hasTopics] = useState(getInitialHasTopics);

  useEffect(() => {
    const container = canvasRef.current?.parentElement;
    if (container) {
      setDimensions({ width: container.clientWidth, height: Math.max(400, container.clientHeight) });
    }
    const handleResize = () => {
      const el = canvasRef.current?.parentElement;
      if (el) {
        setDimensions({ width: el.clientWidth, height: Math.max(400, el.clientHeight) });
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!hasTopics) return;
    const topics = getTopics();
    if (topics.length === 0) return;

    const width = dimensions.width;
    const height = dimensions.height;

    const nodes: GraphNode[] = topics.map((t, i) => {
      const angle = (2 * Math.PI * i) / topics.length;
      const radius = Math.min(width, height) * 0.3;
      return {
        id: t.id,
        x: width / 2 + radius * Math.cos(angle) + (Math.random() - 0.5) * 50,
        y: height / 2 + radius * Math.sin(angle) + (Math.random() - 0.5) * 50,
        vx: 0,
        vy: 0,
        name: t.name,
        color: t.color,
        radius: t.parentId ? 12 : 20,
        parentId: t.parentId,
      };
    });

    const edges: Edge[] = topics
      .filter(t => t.parentId)
      .map(t => ({ source: t.parentId!, target: t.id }));

    nodesRef.current = nodes;
    edgesRef.current = edges;
  }, [dimensions, hasTopics]);

  useEffect(() => {
    if (!hasTopics) return;

    const animate = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const nodes = nodesRef.current;
      const edges = edgesRef.current;
      const hovered = hoveredRef.current;
      const width = dimensions.width;
      const height = dimensions.height;

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[j].x - nodes[i].x;
          const dy = nodes[j].y - nodes[i].y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const force = 2000 / (dist * dist);
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          nodes[i].vx -= fx;
          nodes[i].vy -= fy;
          nodes[j].vx += fx;
          nodes[j].vy += fy;
        }
      }

      for (const edge of edges) {
        const source = nodes.find(n => n.id === edge.source);
        const target = nodes.find(n => n.id === edge.target);
        if (!source || !target) continue;
        const dx = target.x - source.x;
        const dy = target.y - source.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const force = (dist - 100) * 0.01;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        source.vx += fx;
        source.vy += fy;
        target.vx -= fx;
        target.vy -= fy;
      }

      for (const node of nodes) {
        if (draggingRef.current === node.id) continue;
        const cx = width / 2 - node.x;
        const cy = height / 2 - node.y;
        node.vx += cx * 0.001;
        node.vy += cy * 0.001;
        node.vx *= 0.9;
        node.vy *= 0.9;
        node.x += node.vx;
        node.y += node.vy;
        node.x = Math.max(node.radius, Math.min(width - node.radius, node.x));
        node.y = Math.max(node.radius, Math.min(height - node.radius, node.y));
      }

      ctx.clearRect(0, 0, width, height);

      for (const edge of edges) {
        const source = nodes.find(n => n.id === edge.source);
        const target = nodes.find(n => n.id === edge.target);
        if (!source || !target) continue;
        ctx.beginPath();
        ctx.moveTo(source.x, source.y);
        ctx.lineTo(target.x, target.y);
        ctx.strokeStyle = hovered === edge.source || hovered === edge.target
          ? 'rgba(99, 102, 241, 0.6)'
          : 'rgba(156, 163, 175, 0.3)';
        ctx.lineWidth = hovered === edge.source || hovered === edge.target ? 2 : 1;
        ctx.stroke();
      }

      for (const node of nodes) {
        const isHovered = hovered === node.id;
        ctx.beginPath();
        ctx.arc(node.x, node.y, isHovered ? node.radius + 3 : node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();
        if (isHovered) {
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        ctx.fillStyle = '#fff';
        ctx.font = `${isHovered ? '12' : '10'}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(node.name, node.x, node.y + node.radius + 14);
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [dimensions, hasTopics]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (draggingRef.current) {
      const node = nodesRef.current.find(n => n.id === draggingRef.current);
      if (node) {
        node.x = x;
        node.y = y;
        node.vx = 0;
        node.vy = 0;
      }
      return;
    }

    const found = nodesRef.current.find(n => {
      const dx = n.x - x;
      const dy = n.y - y;
      return Math.sqrt(dx * dx + dy * dy) < n.radius + 5;
    });
    hoveredRef.current = found?.id || null;
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const clicked = nodesRef.current.find(n => {
      const dx = n.x - x;
      const dy = n.y - y;
      return Math.sqrt(dx * dx + dy * dy) < n.radius + 5;
    });
    if (clicked) draggingRef.current = clicked.id;
  };

  const handleMouseUp = () => {
    draggingRef.current = null;
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">Knowledge Graph</h2>
      {!hasTopics ? (
        <div className="text-center py-12 text-gray-400">
          <p className="text-sm">Add topics with subtopics to see your knowledge graph!</p>
        </div>
      ) : (
        <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-700">
          <canvas
            ref={canvasRef}
            width={dimensions.width}
            height={dimensions.height}
            onMouseMove={handleMouseMove}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className="cursor-grab active:cursor-grabbing"
          />
        </div>
      )}
      <p className="text-xs text-gray-500 text-center">
        Drag nodes to rearrange. Connected nodes represent parent-child topic relationships.
      </p>
    </div>
  );
}
