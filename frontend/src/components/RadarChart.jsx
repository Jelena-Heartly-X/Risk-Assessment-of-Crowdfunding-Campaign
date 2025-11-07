import React, { useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js';
import { Radar } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

function RadarChart({ featureImportance }) {
  if (!featureImportance || Object.keys(featureImportance).length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No feature importance data available</p>
      </div>
    );
  }

  // Convert feature importance to chart data
  const features = Object.keys(featureImportance);
  const values = Object.values(featureImportance).map(v => v * 100); // Convert to percentage

  // Create readable labels
  const labels = features.map(feature => {
    return feature
      .replace(/_/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase())
      .replace('Usd', 'USD')
      .replace('Te', '');
  });

  const data = {
    labels: labels,
    datasets: [
      {
        label: 'Feature Impact (%)',
        data: values,
        backgroundColor: 'rgba(99, 102, 241, 0.35)',
        borderColor: 'rgba(79, 70, 229, 1)',
        borderWidth: 3,
        pointBackgroundColor: 'rgba(79, 70, 229, 1)',
        pointBorderColor: '#fff',
        pointBorderWidth: 3,
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(79, 70, 229, 1)',
        pointHoverBorderWidth: 4,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 2,
    scales: {
      r: {
        beginAtZero: true,
        max: Math.max(...values) * 1.2, // Add 20% padding
        min: 0,
        ticks: {
          stepSize: 5,
          callback: function(value) {
            return value.toFixed(0) + '%';
          },
          font: {
            size: 12,
            weight: '600',
            family: 'Inter, sans-serif'
          },
          color: '#1f2937',
          backdropColor: 'transparent',
          showLabelBackdrop: false
        },
        pointLabels: {
          font: {
            size: 13,
            weight: 'bold',
            family: 'Inter, sans-serif'
          },
          color: '#111827',
          padding: 10
        },
        grid: {
          color: 'rgba(99, 102, 241, 0.2)',
          lineWidth: 2
        },
        angleLines: {
          color: 'rgba(99, 102, 241, 0.15)',
          lineWidth: 1.5
        }
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
        backgroundColor: 'rgba(17, 24, 39, 0.95)',
        padding: 16,
        titleFont: {
          size: 15,
          weight: 'bold',
          family: 'Inter, sans-serif'
        },
        bodyFont: {
          size: 14,
          family: 'Inter, sans-serif'
        },
        cornerRadius: 8,
        displayColors: true,
        borderColor: 'rgba(99, 102, 241, 0.5)',
        borderWidth: 2,
        callbacks: {
          label: function(context) {
            return `Impact: ${context.parsed.r.toFixed(1)}%`;
          },
          title: function(context) {
            return context[0].label;
          }
        }
      },
    },
  };

  return (
    <div className="w-full h-full">
      <Radar data={data} options={options} />
    </div>
  );
}

export default RadarChart;
