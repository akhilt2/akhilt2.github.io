{
  "title": "RISC-V processor",
  "description": "A five-stage RV32I-based processor in Verilog, with a 69-instruction test program and Spartan-7 FPGA implementation reports.",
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

{{< anchor "instruction-dependencies" >}}{{< anchor "implementation" >}}I worked on a five-stage RV32I implementation in Verilog. The project started with a single-cycle core and moved to a pipeline with forwarding and a load-use interlock. For Level 4, the test program was expanded to 69 instructions.

{{< anchor "verification" >}}The Spartan-7 timing report is included: 100 MHz was the design constraint, and the implementation did not meet it. The board-level core supports word-sized memory accesses. A separate two-wide core is simulation-only.
