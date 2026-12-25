// Pure-GS zero-libc greenchat-ios-xcode-20261113 mobile/prepare-xcode-mac.sh policy (ZERO .c files)
fn g3_ok(cfg_ok:int, auth_ok:int, state_ok:int, safe_ok:int, exit_ok:int) -> int =
  (cfg_ok == 1 && auth_ok == 1 && state_ok == 1 && safe_ok == 1 && exit_ok == 1) ? 1 : 0;

fn g3_ok_selftest(d:int) -> int =
  let c0 = g3_ok(1, 1, 1, 1, 1) == 1 ? 1 : 0 in
  let c1 = g3_ok(0, 1, 1, 1, 1) == 0 ? 1 : 0 in
  let c2 = g3_ok(1, 0, 1, 1, 1) == 0 ? 1 : 0 in
  let c3 = g3_ok(1, 1, 0, 1, 1) == 0 ? 1 : 0 in
  let c4 = g3_ok(1, 1, 1, 0, 1) == 0 ? 1 : 0 in
  let c5 = g3_ok(1, 1, 1, 1, 0) == 0 ? 1 : 0 in
  let c6 = g3_ok(2, 1, 1, 1, 1) == 0 ? 1 : 0 in
  let c7 = g3_ok(1, 1, 1, 1, 2) == 0 ? 1 : 0 in
  c0 + c1 + c2 + c3 + c4 + c5 + c6 + c7;

effect(write, exit_group)
fn gci_prep_xcode_sh_main(d:int) -> int =
  let ok = g3_ok_selftest(0) in
  ok == 8 ?
    (let w = sys_write(1, "GCI_PREP_XCODE_SH=PASS checks=8/8\n", 34) in sys_exit(w < (0 - 1000000) ? 99 : 0)) :
    (let w = sys_write(1, "GCI_PREP_XCODE_SH=FAIL\n", 23) in sys_exit(w < (0 - 1000000) ? 99 : 1));
