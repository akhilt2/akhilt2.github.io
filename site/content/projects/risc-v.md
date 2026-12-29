{
  "title": "RISC-V processor",
  "description": "A five-stage RV32I core in Verilog, from basic instruction execution to a pipelined design targeting the Spartan-7 FPGA. The project includes a 69-instruction test program and timing reports.",
  "weight": 1,
  "slug": "risc-v",
  "discipline": "Computer architecture",
  "technologies": [
    "Verilog",
    "Vivado",
    "FPGA"
  ],
  "source": "https://github.com/akhilt2/RISC-V",
  "source_label": "Source code",
  "evidence": "timing",
  "disciplines": [
    "hardware"
  ],
  "project_site": "https://akhilt2.github.io/RISC-V/"
}

## Instruction dependencies

When a load is followed by an instruction that needs its result, the five-stage pipeline must wait. Forwarding handles other dependencies without unnecessary stalls.

## Implementation

Instruction fetch, decode, execute, memory and write-back stages, alongside forwarding paths and interlocks. The repository includes a separate two-wide implementation in simulation.

## Verification

The repository documents its test programs and FPGA synthesis reports. The 100 MHz clock is a design target, not a claim of timing closure. A separate two-wide design was explored in simulation.
