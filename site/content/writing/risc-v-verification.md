---
title: "Testing a pipelined RISC-V core"
description: "Load-use stalls and FPGA timing in my RV32I project."
type: writing
weight: 10
---
{{< anchor "when-forwarding-isnt-enough" >}}Here's an example of two instructions where forwarding alone is not enough:

```asm
lw  x5, 0(x2)
add x6, x5, x7
```

The second instruction needs a value that the load won't have ready at the end of its execute stage. My five-stage core inserts a one-cycle bubble, then forwards the value when it's available.

{{< anchor "a-program-as-a-test" >}}Level 3 and Level 4 use the same RTL. For Level 4, I focused on verification instead of adding another feature: its 69-instruction program exercises arithmetic, branches, memory accesses and function calls.

{{< anchor "passing-simulation-is-not-timing-closure" >}}The post-route FPGA report is worth checking separately from simulation. The Level 4 implementation has a worst setup slack of −3.407 ns at a 100 MHz clock constraint. Passing a functional test doesn't mean the design meets its clock target.

[RTL, tests and timing reports](https://github.com/akhilt2/RISC-V)
