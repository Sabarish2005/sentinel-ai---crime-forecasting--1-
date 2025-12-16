import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { CrimeIncident } from '../types';

interface HeatmapMapProps {
  data: CrimeIncident[];
}

export const HeatmapMap: React.FC<HeatmapMapProps> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || !data.length) return;

    const svg = d3.select(svgRef.current);
    const width = 800;
    const height = 600;

    // Clear previous
    svg.selectAll("*").remove();

    // 1. Draw Abstract City Background (Grid/Blocks)
    const cityGroup = svg.append("g").attr("class", "city-map");
    
    // Create random city blocks
    const blocks = [];
    for(let x = 0; x < 10; x++) {
      for(let y = 0; y < 8; y++) {
        if (Math.random() > 0.3) { // 70% chance of a block existing
          blocks.push({ x: x * 80 + 10, y: y * 75 + 10, w: 60, h: 55 });
        }
      }
    }

    cityGroup.selectAll("rect")
      .data(blocks)
      .enter()
      .append("rect")
      .attr("x", d => d.x)
      .attr("y", d => d.y)
      .attr("width", d => d.w)
      .attr("height", d => d.h)
      .attr("rx", 4)
      .attr("fill", "#e2e8f0") // Slate-200
      .attr("stroke", "#cbd5e1")
      .attr("stroke-width", 1);

    // 2. Prepare Data Scales
    // Input data is 0-100, map to 0-800 / 0-600
    const xScale = d3.scaleLinear().domain([0, 100]).range([0, width]);
    const yScale = d3.scaleLinear().domain([0, 100]).range([height, 0]); // Invert Y for map coords usually

    // 3. Draw Heatmap Density
    // Use D3 contour density
    const densityData = d3.contourDensity<CrimeIncident>()
      .x(d => xScale(d.lng))
      .y(d => yScale(d.lat))
      .size([width, height])
      .bandwidth(20) // Blur amount
      .thresholds(15) // Number of layers
      (data);

    const colorScale = d3.scaleSequential(d3.interpolateInferno)
      .domain([0, d3.max(densityData, d => d.value) || 0.01]);

    // Render Contours
    svg.append("g")
      .attr("class", "heatmap-contours")
      .selectAll("path")
      .data(densityData)
      .enter()
      .append("path")
      .attr("d", d3.geoPath())
      .attr("fill", d => colorScale(d.value))
      .attr("fill-opacity", 0.6)
      .attr("stroke", "none");

    // 4. Draw Points (optional, for detail)
    svg.append("g")
      .selectAll("circle")
      .data(data)
      .enter()
      .append("circle")
      .attr("cx", d => xScale(d.lng))
      .attr("cy", d => yScale(d.lat))
      .attr("r", 2)
      .attr("fill", "rgba(255,255,255,0.5)")
      .attr("pointer-events", "none");

  }, [data]);

  return (
    <div className="w-full h-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shadow-inner relative">
      <svg 
        ref={svgRef} 
        viewBox="0 0 800 600" 
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
      />
      <div className="absolute bottom-4 right-4 bg-white/90 px-3 py-1 rounded text-xs font-medium text-slate-600 shadow backdrop-blur">
        Simulated Geo-Spatial Data
      </div>
    </div>
  );
};
