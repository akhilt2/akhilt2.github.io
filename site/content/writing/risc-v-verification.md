---
title: "Testing a pipelined RISC-V core"
description: "Data dependencies, self-checking programs and the difference between passing simulation and meeting FPGA timing."
type: writing
weight: 10
---
A five-stage processor looks straightforward when each instruction is drawn on its own timeline. The interesting part begins when the execution of adjacent instructions overlaps.

## When forwarding isn't enough

Consider these two instructions:

```asm
lw  x5, 0(x2)
add x6, x5, x7
```

The second instruction needs the value loaded by the first. For an ordinary arithmetic dependency, the new value can often be passed directly from a later pipeline stage to the inputs of the ALU. But a load doesn't have its result ready at the end of the execute stage. Forwarding alone is insufficient here: the dependent instruction has to wait.

The RV32I project handles this kind of dependency by inserting a one-cycle bubble. Branches introduce a different problem: instructions fetched along the wrong path must be discarded when a branch changes control flow.

## A program as a test

Rather than checking one instruction in isolation, the Level 4 test suite executes a program of 69 instructions. It exercises combinations of arithmetic, memory accesses, conditional branches and function calls. The testbench compares calculated register values with explicit expectations, and reports a failure when they disagree.

Level 3 and Level 4 are particularly interesting to compare. Their RTL is identical. The difference is the depth of verification around it. A more thorough test suite isn't a new processor architecture, but it makes the evidence about that processor much stronger.

## Passing simulation is not timing closure

The public board implementation targets a 10 ns clock period on a Spartan-7 FPGA. Its post-route timing report shows negative setup slack at that constraint, so the design cannot be described as meeting 100 MHz. The reported critical path connects forwarding and ALU logic to branch handling and the pipeline flush.

Functional correctness and timing closure are separate questions. The first concerns whether the processor produces the expected outputs; the second concerns whether the physical design can produce them within its clock period. Both matter before putting a core into a larger system.

The [project repository](https://github.com/akhilt2/RISC-V) includes its RTL, simulation programs, design notes and timing results.
