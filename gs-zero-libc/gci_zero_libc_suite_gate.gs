// Pure-GS zero-libc greenchat-ios-xcode-20261113 gci_zero_libc_suite_gate (ZERO .c files)
fn put_buf7(buf:int, off:int, v:int, n:int) -> int =
  let a = n > 0 ? buf_set_byte(buf, off, v & 255) : 0 in
  let b = n > 1 ? buf_set_byte(buf, off + 1, (v >> 8) & 255) : 0 in
  let c = n > 2 ? buf_set_byte(buf, off + 2, (v >> 16) & 255) : 0 in
  let d = n > 3 ? buf_set_byte(buf, off + 3, (v >> 24) & 255) : 0 in
  let e = n > 4 ? buf_set_byte(buf, off + 4, (v >> 32) & 255) : 0 in
  let f = n > 5 ? buf_set_byte(buf, off + 5, (v >> 40) & 255) : 0 in
  let g = n > 6 ? buf_set_byte(buf, off + 6, (v >> 48) & 255) : 0 in
  a + b + c + d + e + f + g;
fn set_dot(buf:int) -> int =
  let w = put_buf7(buf, 0, 46, 2) in buf + w * 0;
effect(openat, close)
fn exists_rel(dfd:int, p:int) -> int =
  let fd = sys_openat(dfd, p, 655360, 0) in
  fd < 0 ? 0 : (let c = sys_close(fd) in 1);

effect(openat, close)
fn check_all(dfd:int, pbuf:int) -> int =
  let f0_0 = put_buf7(pbuf, 0, 31369502581945191, 7) in
  let f0_1 = put_buf7(pbuf, 7, 29044026500541485, 7) in
  let f0_2 = put_buf7(pbuf, 14, 30515250367261027, 7) in
  let f0_3 = put_buf7(pbuf, 21, 32474494424145764, 7) in
  let f0_4 = put_buf7(pbuf, 28, 1936141928, 5) in
  let c_f0 = exists_rel(dfd, pbuf + (f0_0 + f0_1 + f0_2 + f0_3 + f0_4) * 0) in
  let f1_0 = put_buf7(pbuf, 0, 31369502581945191, 7) in
  let f1_1 = put_buf7(pbuf, 7, 29044026500541485, 7) in
  let f1_2 = put_buf7(pbuf, 14, 30515250367261027, 7) in
  let f1_3 = put_buf7(pbuf, 21, 32474494424145764, 7) in
  let f1_4 = put_buf7(pbuf, 28, 439905234536, 6) in
  let c_f1 = exists_rel(dfd, pbuf + (f1_0 + f1_1 + f1_2 + f1_3 + f1_4) * 0) in
  let f2_0 = put_buf7(pbuf, 0, 31369502581945191, 7) in
  let f2_1 = put_buf7(pbuf, 7, 29044026500541485, 7) in
  let f2_2 = put_buf7(pbuf, 14, 30515250367261027, 7) in
  let f2_3 = put_buf7(pbuf, 21, 32474545846968164, 7) in
  let f2_4 = put_buf7(pbuf, 28, 1936141928, 5) in
  let c_f2 = exists_rel(dfd, pbuf + (f2_0 + f2_1 + f2_2 + f2_3 + f2_4) * 0) in
  let f3_0 = put_buf7(pbuf, 0, 31369502581945191, 7) in
  let f3_1 = put_buf7(pbuf, 7, 29044026500541485, 7) in
  let f3_2 = put_buf7(pbuf, 14, 30515250367261027, 7) in
  let f3_3 = put_buf7(pbuf, 21, 32474545846968164, 7) in
  let f3_4 = put_buf7(pbuf, 28, 439905234536, 6) in
  let c_f3 = exists_rel(dfd, pbuf + (f3_0 + f3_1 + f3_2 + f3_3 + f3_4) * 0) in
  let f4_0 = put_buf7(pbuf, 0, 31369502581945191, 7) in
  let f4_1 = put_buf7(pbuf, 7, 29044026500541485, 7) in
  let f4_2 = put_buf7(pbuf, 14, 31636739577571683, 7) in
  let f4_3 = put_buf7(pbuf, 21, 27425584424513631, 7) in
  let f4_4 = put_buf7(pbuf, 28, 32483071340273508, 7) in
  let f4_5 = put_buf7(pbuf, 35, 0, 1) in
  let c_f4 = exists_rel(dfd, pbuf + (f4_0 + f4_1 + f4_2 + f4_3 + f4_4 + f4_5) * 0) in
  let f5_0 = put_buf7(pbuf, 0, 31369502581945191, 7) in
  let f5_1 = put_buf7(pbuf, 7, 29044026500541485, 7) in
  let f5_2 = put_buf7(pbuf, 14, 31636739577571683, 7) in
  let f5_3 = put_buf7(pbuf, 21, 27425584424513631, 7) in
  let f5_4 = put_buf7(pbuf, 28, 30510547480043364, 7) in
  let f5_5 = put_buf7(pbuf, 35, 102, 2) in
  let c_f5 = exists_rel(dfd, pbuf + (f5_0 + f5_1 + f5_2 + f5_3 + f5_4 + f5_5) * 0) in
  let f6_0 = put_buf7(pbuf, 0, 31369502581945191, 7) in
  let f6_1 = put_buf7(pbuf, 7, 29044026500541485, 7) in
  let f6_2 = put_buf7(pbuf, 14, 31636739577571683, 7) in
  let f6_3 = put_buf7(pbuf, 21, 26851604827437151, 7) in
  let f6_4 = put_buf7(pbuf, 28, 495652333683, 6) in
  let c_f6 = exists_rel(dfd, pbuf + (f6_0 + f6_1 + f6_2 + f6_3 + f6_4) * 0) in
  let f7_0 = put_buf7(pbuf, 0, 31369502581945191, 7) in
  let f7_1 = put_buf7(pbuf, 7, 29044026500541485, 7) in
  let f7_2 = put_buf7(pbuf, 14, 31636739577571683, 7) in
  let f7_3 = put_buf7(pbuf, 21, 26851604827437151, 7) in
  let f7_4 = put_buf7(pbuf, 28, 112615740041331, 7) in
  let c_f7 = exists_rel(dfd, pbuf + (f7_0 + f7_1 + f7_2 + f7_3 + f7_4) * 0) in
  let f8_0 = put_buf7(pbuf, 0, 31369502581945191, 7) in
  let f8_1 = put_buf7(pbuf, 7, 29044026500541485, 7) in
  let f8_2 = put_buf7(pbuf, 14, 33060551351298403, 7) in
  let f8_3 = put_buf7(pbuf, 21, 32474502762684272, 7) in
  let f8_4 = put_buf7(pbuf, 28, 1936141928, 5) in
  let c_f8 = exists_rel(dfd, pbuf + (f8_0 + f8_1 + f8_2 + f8_3 + f8_4) * 0) in
  let f9_0 = put_buf7(pbuf, 0, 31369502581945191, 7) in
  let f9_1 = put_buf7(pbuf, 7, 29044026500541485, 7) in
  let f9_2 = put_buf7(pbuf, 14, 33060551351298403, 7) in
  let f9_3 = put_buf7(pbuf, 21, 32474502762684272, 7) in
  let f9_4 = put_buf7(pbuf, 28, 439905234536, 6) in
  let c_f9 = exists_rel(dfd, pbuf + (f9_0 + f9_1 + f9_2 + f9_3 + f9_4) * 0) in
  c_f0 + c_f1 + c_f2 + c_f3 + c_f4 + c_f5 + c_f6 + c_f7 + c_f8 + c_f9;

effect(openat, close, mmap, write, exit_group)
fn gci_zero_libc_suite_gate_main(d:int) -> int =
  let pbuf = sys_mmap_rw(4096) in
  let root_ptr = cli_argc() >= 2 ? cli_argv_ptr(1) : set_dot(pbuf) in
  let dfd = sys_openat(0 - 100, root_ptr, 720896, 0) in
  dfd < 0 ?
    (let w = sys_write(1, "GCI_ZERO_LIBC_SUITE_GATE=FAIL root_open\n", 40) in sys_exit(w < (0 - 1000000) ? 99 : 1)) :
  let ok = check_all(dfd, pbuf) in
  let cl = sys_close(dfd) in
  ok == 10 ?
    (let w = sys_write(1, "GCI_ZERO_LIBC_SUITE_GATE=PASS elfs=5 checked=10/10 nofollow=1\n", 62) in sys_exit(w < (0 - 1000000) ? 99 : 0)) :
    (let w = sys_write(1, "GCI_ZERO_LIBC_SUITE_GATE=FAIL\n", 30) in sys_exit(w < (0 - 1000000) ? 99 : 1));
