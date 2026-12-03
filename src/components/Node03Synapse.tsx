import React from 'react';

function Node03Synapse(): JSX.Element {
  return (
    <svg className="node03-synapse" viewBox="-30 -10 300 270" aria-hidden="true">
      <g className="benzene-legs">
        <path className="benzene-leg benzene-leg--arille" d="M211 67 231 55 251 55" />
        <path className="benzene-leg benzene-leg--envie" d="M29 173 9 185 -11 185" />
      </g>
      <g className="benzene-extrusion">
        <polygon className="benzene-back" points="134,27 225,79 225,185 134,237 43,185 43,79" />
        <path className="benzene-side benzene-side--shielle" d="M120 15 134 27M120 225 134 237" />
        <path className="benzene-side benzene-side--arille" d="M211 67 225 79M29 173 43 185" />
        <path className="benzene-side benzene-side--envie" d="M211 173 225 185M29 67 43 79" />
      </g>
      <g className="benzene-front">
        <polygon className="benzene-edge" points="120,15 211,67 211,173 120,225 29,173 29,67" />
        <path className="benzene-double-bond benzene-double-bond--shielle" d="M120 39 181 74" />
        <path className="benzene-double-bond benzene-double-bond--arille" d="M184 91 184 149" />
        <path className="benzene-double-bond benzene-double-bond--envie" d="M120 201 59 166" />
        <circle className="benzene-node benzene-node--shielle" cx="120" cy="15" r="6" />
        <circle className="benzene-node benzene-node--arille" cx="211" cy="173" r="6" />
        <circle className="benzene-node benzene-node--envie" cx="29" cy="67" r="6" />
        <polygon className="benzene-current" points="120,15 211,67 211,173 120,225 29,173 29,67" />
      </g>
    </svg>
  );
}

export default Node03Synapse;
