#!/usr/bin/env python3
import subprocess, sys, time
from pathlib import Path
ROOT = Path(".").resolve()
GZL = ROOT / "gs-zero-libc"
CORES = [
    ("gci_build_ipa_sh", "GCI_BUILD_IPA_SH=PASS checks=8/8"),
    ("gci_build_sim_sh", "GCI_BUILD_SIM_SH=PASS checks=8/8"),
    ("gci_prep_payload_sh", "GCI_PREP_PAYLOAD_SH=PASS checks=8/8"),
    ("gci_prep_xcode_sh", "GCI_PREP_XCODE_SH=PASS checks=8/8"),
    ("gci_setup_mac_sh", "GCI_SETUP_MAC_SH=PASS checks=8/8"),
]
GATES = [("gci_zero_libc_suite_gate", "GCI_ZERO_LIBC_SUITE_GATE=PASS elfs=5 checked=10/10 nofollow=1")]
def run_env_empty(cmd):
    return subprocess.run(cmd, env={}, capture_output=True, text=True, timeout=15)
def main():
    passed = failed = 0; t_elf = 0.0
    for name, expected in CORES:
        elf = GZL / f"{name}.elf"; t0 = time.perf_counter()
        r = run_env_empty([str(elf)]); t_elf += (time.perf_counter() - t0)
        if r.returncode == 0 and r.stdout.strip() == expected: passed += 1
        else: print(f"FAIL core {name}: rc={r.returncode} out={r.stdout!r}"); failed += 1
    for gname, expected in GATES:
        elf = GZL / f"{gname}.elf"
        r = run_env_empty([str(elf), str(ROOT)])
        if r.returncode == 0 and r.stdout.strip() == expected: passed += 1
        else: print(f"FAIL gate {gname}: rc={r.returncode} out={r.stdout!r}"); failed += 1
        rn = run_env_empty([str(elf), "/nonexistent-gci-root-check"])
        if rn.returncode != 0 and "root_open" in rn.stdout: passed += 1
        else: print(f"FAIL neg_gate {gname}: rc={rn.returncode} out={rn.stdout!r}"); failed += 1
    iters = 30; t_py = 0.0
    for _ in range(iters):
        t0 = time.perf_counter()
        subprocess.run([sys.executable, "-c", "f=lambda a,b,c,d,e:1 if (a==1 and b==1 and c==1 and d==1 and e==1) else 0; assert sum([f(1,1,1,1,1)==1,f(0,1,1,1,1)==0,f(1,0,1,1,1)==0,f(1,1,0,1,1)==0,f(1,1,1,0,1)==0,f(1,1,1,1,0)==0,f(2,1,1,1,1)==0,f(1,1,1,1,2)==0])==8"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
        t_py += (time.perf_counter() - t0)
    elf_avg = (t_elf / len(CORES)) * 1000.0; py_avg = (t_py / iters) * 1000.0
    print(f"BENCHMARK elf_avg_ms={elf_avg:.3f} py_avg_ms={py_avg:.3f} speedup={(py_avg/elf_avg):.1f}x")
    print(f"SUMMARY passed={passed} failed={failed} total={passed+failed}")
    sys.exit(0 if failed == 0 else 1)
if __name__ == "__main__": main()
