// Ustvari tools/make-tactics.mjs iz baze nalog Lichess (database.lichess.org, CC0). Ne spreminjaj ročno.
// id|pozicija pred nasprotnikovo potezo|poteze (prva je nasprotnikova)|rating|tema
export const DATA = `1tfF2|7k/1b4p1/p6p/1pp2BbN/6QP/P1P5/1q4P1/7K b - -|g5h4 g4g7|510|mateIn1
2dKdW|4q1k1/6p1/1pQ2pP1/2p5/1p3NK1/1Pn5/P7/8 b - -|c3e4 c6e8|547|mateIn1
2mIIM|r3brk1/p4pp1/2p4p/2Np1N2/1P3bQ1/5P2/P4KP1/q6R b - -|a1h1 g4g7|529|mateIn1
3THwu|1k2q3/ppp3Qp/8/2b2N2/6P1/P7/1PP5/2K5 w - -|g7h7 e8e1|471|mateIn1
0hwpS|r4rk1/p4ppp/3b4/1N2pq2/2Ppn3/8/PP1B1PPP/2RQ1K1R w - -|b5d6 f5f2|599|mateIn1
3750W|3r4/7p/1pk2p2/1R2bn2/1PP5/8/5PP1/R6K w - -|a1a6 d8d1|457|mateIn1
2S9Sl|5k1r/ppq2ppp/8/1B6/4Q1n1/1PP1bN2/P7/R4K2 b - -|h7h5 e4e8|494|mateIn1
041Bo|8/3b3p/3p2pQ/8/2P2P2/3P1Bk1/P6p/1r5K w - -|f3d1 b1d1|444|mateIn1
3SHxK|r1b2knr/1ppp1Bpp/p1n2q2/2b1p1N1/4P3/3P4/PPP2PPP/RNBQK2R w KQ -|f7d5 f6f2|512|mateIn1
2F0dV|r3kb2/p1q3p1/2p1p1p1/5p1r/5Nn1/P6P/1BPP1PP1/R2Q1RK1 w q -|f4h5 c7h2|505|mateIn1
2KaXS|8/pr6/k7/1pp5/2Qp4/P5q1/1PP5/2K1R3 w - -|c4c5 g3e1|552|mateIn1
0PPPx|r1b2r2/4bppk/ppp4p/5P2/2q1P1n1/2N3Q1/PPP3PP/R1B2R1K w - -|g3g4 c4f1|450|mateIn1
1kG9Q|r1bqk2r/pppp1pp1/2n4p/4p2Q/2B1n2N/2PP4/PP3bPP/RNB2K1R b kq -|f2h4 h5f7|589|mateIn1
11RJ0|r1bqkbnr/ppp2ppp/3p4/8/3pP3/1B3Q2/PPP2PPP/RNB2RK1 b kq -|c7c5 f3f7|573|mateIn1
1WGtQ|r1bq1rk1/ppp2pp1/2np3p/b3P3/3P4/2P2N2/P1Q2PPP/RBB1K2R b KQ -|d6e5 c2h7|437|mateIn1
1yitf|rn2k2r/ppp1bpp1/3q1np1/3p2B1/3P4/2N1P3/PP2NPPP/R2QK2R w KQkq -|e1g1 d6h2|542|mateIn1
1s4nT|3r1rk1/pb1n1pp1/4p2p/1pp1P3/3P1q2/P2Q1N2/1PB2PPP/2R2RK1 b - -|c5d4 d3h7|470|mateIn1
3frZ3|1k4r1/pp2n3/5pr1/3pp2p/6qP/2P2QPR/PP4P1/1K1R1N2 w - -|f3f2 g4d1|525|mateIn1
1npYq|r4rk1/1b3pb1/p1nqp2p/1p4p1/2pPQ3/2P2NP1/PPB3PP/RN1R2K1 b - -|a8b8 e4h7|514|mateIn1
3yTdJ|5r1r/pppkq1bp/b1np1n2/4P3/3P1Q2/1PP5/P4NPP/RNB1R1K1 w - -|e5f6 e7e1|598|mateIn1
23VIj|r1bqkbnr/pp1pp2p/2n3Q1/4p3/5P2/3B4/PB4PP/RN2K1NR b KQkq -|h7g6 d3g6|485|mateIn1
13YPA|r4rk1/2q3p1/p3ppb1/2PpP2p/6n1/1P6/PBPN2PP/R3QRK1 w - -|e5f6 c7h2|770|mateIn1
3abJp|2r1nrk1/p2nqpp1/1p2p2p/3p1Q2/3P2P1/1N1B3P/PP3P2/2R1R1K1 b - -|c8c1 f5h7|784|mateIn1
3Lt8K|6k1/4R3/6Kp/7r/8/8/8/8 b - -|h5h2 e7e8|677|mateIn1
43col|7k/3P3p/p3Np2/4b3/8/P7/1rQ2PPP/6K1 b - -|b2c2 d7d8q|780|mateIn1
3nEUu|r1b3k1/1p5p/p7/3r2p1/4p3/1P2NpPq/P2N1P1P/R2QR2K w - -|e3d5 h3g2|767|mateIn1
1U0ym|3r3k/6p1/8/8/2q1P1Pp/P1R1QP1b/2P2R1P/6K1 w - -|f2d2 c4f1|703|mateIn1
2QUZd|6k1/5p2/6pp/3q4/8/P1Q3PP/1PR2P1K/r7 w - -|c2d2 d5h1|756|mateIn1
2u4mI|r5rk/pb1n1p2/1p2pP1p/2pq1N2/8/2PB3Q/P1P2PPP/R4RK1 b - -|e6f5 h3h6|642|mateIn1
34gd6|r4rk1/pppqb1p1/2bp1n1p/5pN1/3Q3P/1P2P3/PBP1NPP1/2KR3R b - -|f6g4 d4g7|616|mateIn1
0J3Vn|r3r1k1/1p3ppp/2pp1q2/p7/3QPn2/PPN2P1b/2PRBP1P/6RK b - -|f6h4 d4g7|737|mateIn1
1z1dz|3r1rk1/5pb1/p3q3/1p6/8/2P1PRP1/1PQ3K1/7R b - -|d8d7 c2h7|709|mateIn1
21m03|rn3rBk/p2qb1p1/bpp1pp2/3n2N1/3PQ3/5N2/PPP2PPP/R4RK1 b - -|h8g8 e4h7|654|mateIn1
0s80I|1K6/1P1n2pk/7p/4n2P/3r4/8/P7/1RR5 w - -|b8a7 d4a4|616|mateIn1
0NCYa|r4r1k/5p2/p2p1Np1/3PpNQp/8/7P/PPq2PP1/R5K1 b - -|c2f5 g5h6|724|mateIn1
0viLI|6rk/5p1p/3p1PPQ/1p1P4/1P4r1/7R/1q5K/5R2 w - -|h2h1 b2g2|765|mateIn1
21JAW|r3k1r1/p1q1bp1p/5Qb1/1p1B4/6P1/7P/PPP2P2/2KRR3 w q -|d5a8 c7c2|631|mateIn1
2rCfn|r1b2rk1/pp2Qp1p/2p2npB/5B2/3P4/4P3/P2NKPPP/7q b - -|h1h2 e7f8|783|mateIn1
3NyQp|r1b2r2/pp2Nppk/3p4/2p5/4Rn2/2P5/PP3PPP/2K2B1R b - -|f4e6 e4h4|733|mateIn1
3P1g5|6k1/1p3rp1/p2pQ3/8/4Pq1P/6K1/PP3P1R/8 w - -|g3h3 f4f3|796|mateIn1
410ih|r4rk1/2R3Rp/p3p3/q3Pn2/1p4Q1/8/PP3PPP/5K2 b - -|f5g7 g4g7|649|mateIn1
3qZFw|r2qkb1r/p2bp2p/1np2pN1/7Q/3P4/8/PP3PPP/RNB1K2R b KQkq -|h7g6 h5g6|766|mateIn1
0Jtd7|r6r/pp1k1Q1p/2b1p3/5p2/2p5/P3P1B1/4q2P/b4RK1 b - -|d7c8 f7c7|923|mateIn1
3W5cS|4r3/2pk2pp/p2b4/5n2/6P1/1NP1p2P/PP2NK2/R7 w - -|f2f3 f5h4|983|mateIn1
0L6uG|3r2k1/1b3ppp/p1q1p3/5P2/P1pr4/4Q3/BPP3PP/1R3RK1 w - -|f5e6 c6g2|911|mateIn1
15cRz|8/5Q1p/2p5/3p1Nk1/3P3P/6P1/5PK1/q1r5 b - -|g5g4 f2f3|898|mateIn1
3aDEG|r6r/2qb1p1k/5PpQ/pp1p1p2/3P4/2P3P1/P2B2B1/5RK1 b - -|h7g8 h6g7|897|mateIn1
3b1D3|8/pR2bp2/3kp1q1/2rp4/5Q2/1P6/PB6/K7 b - -|d6c6 f4c7|911|mateIn1
1YNPL|r1b1r1k1/ppp2R1p/2n3p1/4N3/2p4Q/8/PPP2KPP/RN1q4 b - -|e8e5 h4h7|964|mateIn1
3bzAo|7Q/5b2/1n6/5p2/3pkP2/8/1p2K3/8 b - -|b2b1q h8e5|982|mateIn1
3cgZU|4k3/ppp1r3/1b6/6P1/6p1/P1B3P1/1P1R2PK/8 w - -|c3f6 e7h7|948|mateIn1
26zI8|5rQk/1b4pp/pp5N/3p4/Pq1P4/8/4NP1P/2R3K1 b - -|f8g8 h6f7|943|mateIn1
38fMX|r2k1b1r/1b1p1ppp/p2q1n2/P2P4/8/3BB3/1P2QPPP/2R2RK1 b - -|d6d5 e3b6|921|mateIn1
0AIaM|2kr3r/1p2bppp/p1n5/2pN4/2b1PB2/2N2P2/1PP3PP/2KR3R b - -|h8e8 d5b6|991|mateIn1
1QHe3|5r1k/p2Q3p/3p1p1q/3P4/2p1P3/6R1/P6P/7K b - -|h6h4 d7g7|875|mateIn1
1rm8W|r1nq1rk1/1p3p2/p1p1bb1p/P2p2pN/3P4/2NBPP2/1PQ3PP/R4RK1 b - -|f6h8 d3h7|935|mateIn1
3eWdg|1k1r4/pR3R2/2p4p/8/3r4/1P6/P5P1/6K1 b - -|b8c8 f7c7|866|mateIn1
3vNzo|4r1k1/5pp1/3q3p/p1pn4/8/1P3Q1P/P1P2PP1/3R2K1 w - -|d1d5 e8e1|975|mateIn1
1SkHO|8/8/1R6/3ppk2/1p4rP/8/2BK1P2/1r6 b - -|f5f4 b6f6|870|mateIn1
2x3Wk|1Q6/4B2k/3p3p/5p2/4b3/1P2N3/P2bP2P/2r3K1 w - -|e3f1 d2e3|950|mateIn1
0WoTU|r4r1k/1b6/1b2pqBQ/1p1p4/1p6/P7/2P2PPP/R3R1K1 b - -|h8g8 h6h7|867|mateIn1
2oH2r|rn3rk1/p4Qpp/2pp4/8/3N2bq/1BP5/P1P2PPP/R3R1K1 b - -|f8f7 e1e8|896|mateIn1
0SIxa|rn3rk1/1p3ppn/2p1p1B1/3p2P1/3P1P2/1Pb1P3/1BP4Q/q1KR2NR w - -|b2a1 a8a1|935|mateIn1
1ZpcX|3r4/1pp2k1p/p4n1Q/5p2/3q1P2/P7/6RP/4R2K b - -|d4d5 h6g7|1099|mateIn1
2DsqH|rnb2rk1/pp4pp/5q2/6N1/PP2QB2/8/4KPPP/b4B1R b - -|b8c6 e4h7|1044|mateIn1
1Bb1D|4brk1/4b1p1/1Rp5/q1PpN2p/3Bp3/4P3/2Q2PPP/6K1 w - -|e5c6 a5e1|1100|mateIn1
0Wk7N|6k1/1p2pp1p/1Nnp1qp1/p2N3P/Prn1P1P1/1P2QP2/1KPR4/5R2 w - -|b2b1 f6b2|1199|mateIn1
0Th1T|r1bq1b1r/pp1k2pp/3p1n2/3N1P2/2pp1B2/5Q2/PP3PPP/2K2BNR b - -|c4c3 f1b5|1185|mateIn1
2zFFM|rn1qkr2/pp2b3/2p3p1/4Qb2/4N3/1B6/PPPP2PP/R1B3K1 b q -|b8d7 e4d6|1166|mateIn1
1QfuY|4nB1k/1p3Qpp/8/3Pp1PP/8/3r4/P1nqK3/R5R1 w - -|e2f1 c2e3|1158|mateIn1
1VB0b|8/2p2ppk/1p2p2B/p3Pn1P/6Q1/2Pr1P2/qP5P/6RK b - -|g7h6 g4g8|1193|mateIn1
29dHV|r2qkb1r/3b1ppn/1p1p2np/pPpPpN2/P1P1P3/2N1B3/4BPPP/R2Q1RK1 b kq -|g6e7 f5d6|1072|mateIn1
1ZdgN|7Q/p1p5/6p1/4R3/6k1/6pP/Pr1q2P1/6K1 b - -|g4f4 h8f6|1147|mateIn1
2mAAv|5R2/pp4kp/3p2rB/4p2Q/3pq2P/6P1/PP5K/8 b - -|g6h6 h5f7|1031|mateIn1
3Z30v|r4rk1/p4pp1/1p3n1p/3ppN2/8/1R1P2Q1/P1q2PPP/4R1K1 b - -|c2d2 g3g7|1045|mateIn1
39M1M|8/8/7R/5kp1/1P3p2/P7/3r2KP/8 w - -|g2f3 g5g4|1192|mateIn1
3ILOK|r3r1k1/pp3pp1/1qn2n1p/2bp1B2/7B/1QP5/PP3PPP/RN2R1K1 w - -|b3b6 e8e1|1149|mateIn1
0eGVd|3kr3/pBpn1ppp/3b4/4n3/1NP2B2/8/PP3PPP/4R1K1 b - -|e5c4 b4c6|1180|mateIn1
3L9zg|8/4p1kp/1P3pp1/PbP5/8/3qB2P/5PP1/2Q1K3 w - -|c1d2 d3f1|1178|mateIn1
44zu1|4rrk1/p1pQ3p/1p1b2p1/3P4/3B1p2/2P4P/q4PP1/2R1R1K1 b - -|a2d2 d7g7|1176|mateIn1
1JAyX|rn1qkb1r/pp2pp1p/2p2np1/4N1B1/2BP2b1/2N5/PPP2PPP/R2QK2R b KQkq -|g4d1 c4f7|1121|mateIn1
45spq|2R2b2/1r3kpp/3pNn2/1p1Pn3/4B3/1P2BP2/P7/1K6 b - -|f8e7 e6g5|1142|mateIn1
1apEZ|8/8/p5p1/6k1/5Q2/6K1/q6P/8 b - -|g5h5 f4h4|1014|mateIn1
126tR|qr6/2k3Q1/1rpbP2p/3p3P/1p1P4/PR6/K1Pp4/1R6 b - -|c7c8 g7d7|1124|mateIn1
2T8Zy|1rb1r1k1/p2nBNb1/3P2pp/qpp1p3/4P3/3Q2P1/4RPBP/1R4K1 b - -|g8f7 d3d5|1369|mateIn1
0uPqG|r4bk1/p1p1nr1n/2Pp4/PP1Np3/2N1Pp1p/5Ppq/4BR2/R2Q2BK w - -|f2h2 g3g2|1329|mateIn1
1nSKa|r1b1nr2/p1p1q1p1/1p2p1k1/4np1Q/2P5/2P5/P4PP1/R1B1KB1R b KQ -|g6f6 c1g5|1268|mateIn1
3GOdp|2kr1b1r/ppq2pp1/2p1pn2/8/3P2p1/2N2n2/PP1BBPPN/R2Q1RK1 w - -|e2f3 c7h2|1396|mateIn1
0E8ZZ|5k2/1b2p1b1/2q5/2p3RQ/2Nn4/3P2PP/P5N1/6K1 w - -|c4e5 c6g2|1356|mateIn1
2nuRs|rnbk1bnr/pp2pQ2/2p2p1p/2N3p1/3P4/2q3B1/P3KPPP/R4BNR b - -|c3a1 f7f8|1336|mateIn1
0QzFM|8/6R1/4p3/4Pk2/2r2n2/P1p2K2/8/2B5 b - -|f4d3 g7g5|1346|mateIn1
2tyf5|6k1/7p/3pN1p1/P1pP4/2P2RP1/2q5/4K1Q1/4r3 w - -|e2f2 c3e3|1366|mateIn1
2pcnM|r1bqkb1r/pp1npppp/3p4/1Bn2N2/5P2/8/PPP1Q1PP/RNB1K2R b KQkq -|g7g6 f5d6|1261|mateIn1
04gjJ|rnbqr1k1/ppp2pp1/3p4/b2nP1NQ/3P4/P7/1P1N1PPP/R1B1K2R b KQ -|g8f8 h5f7|1373|mateIn1
0Ntdw|r2q1nk1/pb2bNp1/2n1prP1/1p1p1p1Q/2pP1B1P/2P1P3/PPBN1P2/2KR3R b - -|f6f7 g6f7|1357|mateIn1
3CPRX|rn1qkb1r/pQ1b2pp/4pn2/1B2N3/8/2N5/PP3PPP/R1B1K2R b KQkq -|d7b5 b7f7|1332|mateIn1
1afJm|r6r/pppbkp2/3p1N1n/1B1N3R/3nP1p1/6P1/PPP5/R3K3 b Q -|e7e6 b5d7|1376|mateIn1
1uXmS|1r3rk1/pppn1pp1/4p1N1/6q1/3PP3/2b5/P2B1PB1/R2Q1K1R b - -|c3d2 h1h8|1291|mateIn1
3OVRl|r7/p1k2Q2/1p3p1p/2p2p2/6q1/1P6/P5PP/3R3K b - -|c7c6 f7d7|1321|mateIn1
0Sjd1|r3kr2/1ppqnNpp/p6B/2bN4/2BnP3/8/PPp3PP/R4R1K b q -|g7h6 d5f6|1283|mateIn1
03Xd6|r1b1r3/ppp2p2/3pk3/4n1B1/8/2N4Q/Pq4PK/5R2 b - -|f7f5 h3f5|1207|mateIn1
3G5N7|6r1/r7/2p5/2Pp4/p2Pp1Pk/4BbR1/5P1K/6R1 b - -|g8g4 g3h3|1355|mateIn1
3K8U0|rn2kbnr/pQ2ppp1/2p1q3/3p2Bp/7P/8/P1P1NPP1/1N3RK1 b kq -|e6e2 b7c8|1340|mateIn1
1MZSt|8/p6p/4p1pk/1BQb4/P5PK/8/3p2r1/8 b - -|d2d1q c5f8|1271|mateIn1
38TdI|2k1Rr2/ppp2rp1/2nb3p/7q/3p4/5N1P/PPPBQPP1/R5K1 b - -|c8d7 e2e6|1376|mateIn1
2VcD2|6k1/p4p1p/1p2p1p1/6QP/2P1r3/1P1r1KR1/P1R3P1/6q1 w - -|f3e4 g1d4|1420|mateIn1
3SGAG|r2qkb1r/pp1nppp1/8/2pP1n2/4N3/5BBP/PPP1QP2/R3K2R b KQkq -|f5g3 e4d6|1501|mateIn1
0BNak|r1b1k1nr/bpp2ppp/3p1q2/p2Pn3/2P5/P1N2N1P/1P3PP1/R1BQKB1R w KQkq -|f3e5 f6f2|1526|mateIn1
0Bzb0|r1b1k3/p4pp1/2p5/3pq3/6nP/2N2K2/PP2PPB1/R2Q1R2 w q -|d1a4 g4h2|1431|mateIn1
1tU3p|3r1br1/1Q1k4/4pP1p/3p4/3P1B2/PN5P/1Pq3PK/8 b - -|d7e8 f6f7|1439|mateIn1
42kmQ|2r1nrk1/1pqb1p2/3pp1pP/6p1/1n1QP3/pPN2P2/P1P1N3/1K1R1B1R b - -|d6d5 h6h7|1413|mateIn1
06aAU|8/3rk1p1/4p3/6Q1/1P3K2/r7/8/8 b - -|e7d6 g5c5|1440|mateIn1
3BGIa|3r4/2p2kpp/5n2/ppb5/5B2/1KPb2P1/PP5P/R2R4 w - -|f4c7 a5a4|1488|mateIn1
49ebp|8/8/4pQpp/4P2k/5Pq1/6P1/6K1/8 b - -|g6g5 f6f7|1402|mateIn1
0vT01|3R4/pr4bk/1p4pp/8/5p2/1BP2p1P/PP3P1K/8 b - -|g6g5 b3c2|1565|mateIn1
2mS9K|3R4/pp4pk/4p3/6KN/4PR2/2P1n3/P6q/8 w - -|f4h4 h2e5|1445|mateIn1
16Gn4|1R6/2p5/3p4/2k5/1p5P/pPq5/P1P3Q1/1Kn5 w - -|b1c1 c3e1|1516|mateIn1
0OZjz|8/2b1qp2/4p1p1/5k1p/3P3P/4QBP1/6K1/8 b - -|e7d6 e3g5|1591|mateIn1
1zANw|R4Q2/1kqr4/8/p2p4/1pn5/1N4P1/5PP1/6K1 b - -|c4b6 b3a5|1452|mateIn1
1FIBJ|r1b1nrk1/1p1nq1p1/p2bppN1/2pp3Q/P2P3P/2P1P1B1/1P1N1PP1/R3K2R b KQ -|d6g3 g6e7|1468|mateIn1
1NrHe|2rqkb1r/pQ2pppp/8/3pP3/2P1n1b1/8/PP3PPP/RNB1KB1R w KQk -|c4d5 c8c1|1423|mateIn1
2DdSw|r1b1qrk1/pp4p1/2n1p1P1/3p1p1Q/3b1P2/3B1N2/PP3PP1/R3K2R b KQ -|f8f6 h5h8|1597|mateIn1
3sdlz|8/6rk/R1R3p1/8/3P1nNK/pr5P/6P1/8 w - -|g2g3 g6g5|1442|mateIn1
0EmiZ|3k4/R5p1/4N2p/3B3P/1b6/4r3/5r2/2K5 b - -|d8e8 d5c6|1581|mateIn1
42jxD|r3k2r/p1p3pp/4pp2/2pp4/3Pn1PP/2NK1B2/PPP2q2/R2Q3R w kq -|f3e4 c5c4|1579|mateIn1
2A636|rnb1k2r/pp3pp1/2p1p3/3P4/2PP2n1/2N2Nq1/PP4B1/R1BQR1K1 w kq -|d5e6 g3f2|1400|mateIn1
2yTlC|4R3/rp1n3k/7b/2p2p1n/6RN/PP5P/1B6/6K1 b - -|f5g4 e8h8|1610|mateIn1
3zIIu|r3k2r/ppqn1pp1/4p1p1/1Bbp4/N7/1P6/P1P2PPP/R2Q1RK1 w kq -|a4c5 c7h2|1658|mateIn1
08dao|2k3nb/1b6/p1nppq2/8/2P1PNp1/3p2P1/P2Q1PB1/2KR4 w - -|d2d3 f6b2|1685|mateIn1
2p3v1|7k/p4Bpp/1p2Q3/3r2K1/6P1/8/PP2q1bP/R7 w - -|g5h4 e2f2|1670|mateIn1
34j7t|8/pp6/2p2kpp/2Pp1p2/1P3n1P/2bPKPN1/P4P2/7B w - -|e3f4 c3d2|1646|mateIn1
1QEms|7k/pp5p/4R3/2p5/2P5/1K1PP1Q1/Pq3rPP/8 w - -|b3a4 b2b4|1698|mateIn1
0SUew|Q2k1b1r/3nq1p1/4p2p/1rp5/8/P7/1B3PPP/R2R2K1 b - -|b5b8 a8b8|1698|mateIn1
45iqE|8/p2Q2pp/4p1k1/2P2p2/2q2P2/4PKP1/7P/8 w - -|c5c6 c4f1|1727|mateIn1
2bnbm|r2qk1nr/ppp1bBp1/7p/4N3/3P4/8/PPP3PP/RN1b1RK1 b kq -|e8f8 e5g6|1671|mateIn1
3Fv34|5rk1/6P1/p1pP4/2q1B3/4bp2/2K5/PQ5P/2RR4 w - -|c3d2 c5e3|1662|mateIn1
3v8Ju|k1b1Q3/p7/1p5p/3P4/4P1pb/3q2B1/P1r3PK/6R1 w - -|g3h4 d3h3|1615|mateIn1
3jzHL|6k1/1p4p1/8/P1R3R1/7p/7P/2P3PK/r2r4 w - -|g2g4 d1d2|1693|mateIn1
2OfFU|6k1/p5pp/1b4r1/P2p4/5p1Q/1P3P2/4qB1P/R4NK1 w - -|g1h1 e2f3|1760|mateIn1
06pJP|r7/pp1n1kp1/2p5/3pp1B1/8/2PP3b/PP2PPBq/R2Q1K2 w - -|g2h3 h2h1|1661|mateIn1
1atfP|2b1r1k1/1p3p1p/2ppnqp1/6r1/4PP1Q/pP4NB/P1PR3P/2K4R w - -|f4g5 f6a1|1784|mateIn1
1VS95|1r6/5Q2/p3p2p/3p2r1/P4pk1/5N2/4B1KP/2q5 b - -|c1e3 h2h3|1679|mateIn1
3kRnf|8/6kp/5nr1/p2p1Q2/Pp1p3P/1P4P1/5RK1/4q3 b - -|f6g4 f5f8|1653|mateIn1
2EnLK|r1b2r1k/4bp1p/p1qp3Q/1pp2pN1/4P3/2NP4/PPP3PP/R4RK1 b - -|e7g5 h6f8|1753|mateIn1
2SLHW|6k1/R4p1p/6p1/3P4/5P1b/3R3P/1P3PPK/2r2r2 w - -|g2g3 f1f2|1652|mateIn1
3FmMq|1R2R3/6pk/7p/4P3/3pb2N/2r3rP/6PK/8 b - -|g7g5 e8e7|1684|mateIn1
0cn6v|8/p4R2/1p6/1P1nk1p1/P1R5/2p5/2K1r3/8 w - -|c2d3 e2d2|1791|mateIn1
07fRV|8/6k1/3p1p2/p2B1Kn1/1p1P2P1/1P2P3/P3R3/2r5 w - -|e3e4 c1f1 e2f2 f1f2|540|mateIn2
38d4u|4r3/p6k/2p1r3/P5R1/8/P2P1p2/5P1P/1R5K w - -|g5f5 e6e1 b1e1 e8e1|478|mateIn2
09p8L|8/R7/5p2/P5p1/4r3/4r1k1/6P1/3R2K1 w - -|a7f7 e3e1 d1e1 e4e1|405|mateIn2
1jXcK|2r1rk2/Bp6/3b1p1p/6p1/B3Q3/P7/1P3PPP/6K1 w - -|a4e8 c8c1 e4e1 c1e1|585|mateIn2
1VSxW|3rr1k1/1b3ppp/pQ6/3p1P2/3P2n1/2N3q1/PP2R1B1/R5K1 b - -|e8e2 b6d8 e2e8 d8e8|570|mateIn2
3skgw|1r3r1k/Q5pp/8/8/4p3/2Np4/P2R1PPP/6K1 w - -|c3e4 b8b1 d2d1 b1d1|581|mateIn2
0xgZS|6k1/2R2ppp/3Np3/4P3/7b/3n1PPb/1P5P/r1B3K1 b - -|d3c1 c7c8 h4d8 c8d8|466|mateIn2
1xOHF|3r2k1/3R2p1/5pKp/pR6/1pPb4/1P4P1/P6P/8 b - -|d8d7 b5b8 d7d8 b8d8|433|mateIn2
2p0oW|3r3k/p4p1p/1p3Pp1/2p5/7P/1P2Q1P1/P3RK2/2q5 b - -|c1h1 e3e8 d8e8 e2e8|447|mateIn2
3yCkq|r4rk1/p4p2/4pbR1/qp6/8/2P1P1QP/PP3P2/2K3R1 b - -|f7g6 g3g6 f6g7 g6g7|546|mateIn2
1sSdr|6k1/pp2rpp1/7p/2p4b/8/8/qPBQ2PP/4N2K b - -|a2a1 d2d8 e7e8 d8e8|515|mateIn2
04YLh|6k1/p6p/2p1q1pB/3B4/3b4/P4QP1/1r5P/5R1K b - -|e6d5 f3d5 c6d5 f1f8|413|mateIn2
05wuR|3r4/2k3b1/2p4p/5Qp1/8/PP6/2P3PP/1K1rR3 w - -|e1d1 d8d1 b1a2 d1a1|524|mateIn2
1dRPB|4r1k1/p3Q1pp/4P3/5p2/3p4/P7/1q3PPP/2R1R1K1 b - -|e8e7 c1c8 e7e8 c8e8|400|mateIn2
1kAYW|5R2/p5pk/7p/2p5/8/4pB2/Pr4PP/6K1 w - -|f8e8 b2b1 f3d1 b1d1|522|mateIn2
0M2Lc|rn1qr1k1/pp3pp1/2p1bb1p/3p4/3P3P/2NB1N2/PPP1QPP1/2K1R2R b - -|e6g4 e2e8 d8e8 e1e8|508|mateIn2
0UeBy|r2q1rk1/p3pp1p/4b1p1/3BQ3/8/8/PPP2PPP/R1B3K1 w - -|d5a8 d8d1 e5e1 d1e1|524|mateIn2
07Qlo|6k1/5pp1/7p/1p1pB3/1P2n3/2P5/2r2PPP/3R2K1 w - -|d1d5 c2c1 d5d1 c1d1|462|mateIn2
0iG71|N5k1/3r1ppp/p7/8/4n3/1P4Pb/PB3b1P/2R1R2K b - -|f2e1 c1c8 d7d8 c8d8|515|mateIn2
0ZRD7|r2r2k1/1p3p2/p1b1pPp1/4B1Qp/2pP4/2q5/P1B2RPP/4R2K w - -|g5h6 c3e1 f2f1 e1f1|563|mateIn2
1Kqlt|3r2k1/pp4p1/1np2bBp/1r5P/8/1P2R3/2P3P1/1K2R3 b - -|g8f8 e3e8 d8e8 e1e8|426|mateIn2
1YFnv|1rb3k1/pp4pP/2pp1qQ1/6b1/2PP4/P4p2/1P3PP1/3K1B1R b - -|g8h8 g6e8 f6f8 e8f8|773|mateIn2
12ghw|6k1/p2Rr3/7p/5ppq/8/2Q1P3/PP3PPP/6K1 w - -|d7e7 h5d1 c3e1 d1e1|722|mateIn2
3KCGT|5rk1/pp1RQ3/q1p3p1/4pBP1/1P2Pn2/P1N5/6P1/6Kr w - -|g1h1 a6f1 h1h2 f1g2|753|mateIn2
1MSAV|r1b3k1/pp3r1p/2p1p1B1/3pP3/5P2/1P2P2R/PKP4R/8 b - -|h7g6 h3h8 g8g7 h2h7|774|mateIn2
17qYE|r3r1k1/pp2qppp/8/n1pp4/P2P4/2PQ2P1/1P2BPP1/2R1K2R b K -|c5c4 d3h7 g8f8 h7h8|726|mateIn2
3iiIb|4r1k1/5pp1/p6p/NpBQ4/5q2/2P4P/PP3PP1/5K2 w - -|c5d6 f4c1 d5d1 c1d1|779|mateIn2
3U5Pe|k4r2/pp4Q1/2p3b1/6Pp/1P3n2/P7/6KP/R7 w - -|g2h1 g6e4 h1g1 f4e2|795|mateIn2
0P5mz|R7/8/8/3r3P/2k5/6B1/4nPPK/8 w - -|h5h6 d5h5 g3h4 h5h4|747|mateIn2
2zqXv|r3kb1r/pp1b2pp/2n5/2p1ppB1/8/3P2NP/PPP1BPP1/2KR3R b kq -|h7h6 e2h5 g7g6 h5g6|761|mateIn2
00ghH|5r1k/6p1/1Q2pq1p/P4r2/3P4/2P1R3/6PP/4R1K1 w - -|d4d5 f5f1 e1f1 f6f1|708|mateIn2
2cm6N|6R1/8/2p5/4p3/PP1bP3/3Bk3/7r/3K4 w - -|d3c2 h2h1 g8g1 h1g1|651|mateIn2
3vS7Q|4rrk1/ppp3p1/2pb3p/5p2/2bP4/2RqBQ1P/PP1NRPP1/6K1 w - -|d2c4 d3d1 e2e1 d1e1|633|mateIn2
17t2T|2b3k1/p4r1p/1p4pQ/3pR3/3B2q1/2P1K3/P5PP/8 b - -|g4g2 e5e8 f7f8 e8f8|773|mateIn2
3kiCF|4r1k1/5ppp/R4nb1/1N6/1p6/5B1P/PPr2PP1/1KR5 w - -|c1c2 e8e1 f3d1 e1d1|695|mateIn2
2C6xk|4r2k/p3r2p/1p6/6p1/5b2/1BN5/PPPR3P/2K2R2 w - -|c3d5 e7e1 f1e1 e8e1|712|mateIn2
2A49L|5r2/pp6/2p3Q1/3kb3/3q4/8/PPP3PP/5R1K w - -|f1f8 d4d1 f8f1 d1f1|614|mateIn2
1Mbsc|r5k1/5ppb/7p/R3q3/1P2p2N/1Pp1b1P1/7P/3Q1R1K b - -|a8a5 d1d8 e5e8 d8e8|743|mateIn2
1P42c|7k/6p1/p6p/2N2Q2/2pNp3/q2b4/4rPPP/1BR1R1K1 w - -|e1e2 a3c1 e2e1 c1e1|719|mateIn2
48gLj|2r3k1/Q4ppp/1p6/2r3q1/8/8/PPPR4/1K1R4 b - -|g5g6 d2d8 c8d8 d1d8|620|mateIn2
0XbqF|8/pp2R3/2pQ1nk1/6qp/PPP5/3P2Pb/1R3P1P/6K1 w - -|e7e5 g5c1 e5e1 c1e1|784|mateIn2
3E80f|1r4rk/p5Qp/4R3/3p4/2pB4/7P/P1q2PP1/4R1K1 b - -|g8g7 e6e8 b8e8 e1e8|705|mateIn2
3qUz7|8/p1r4p/2p1k1p1/3PN1B1/R1P2K1P/8/P5b1/6r1 b - -|c6d5 a4a6 c7c6 a6c6|919|mateIn2
2LWHH|2r3k1/2q1Rpb1/2Np3p/3Q4/8/1P4K1/P7/8 b - -|c7c6 d5f7 g8h8 f7g7|990|mateIn2
1p7lY|7k/2R2Qpp/5p2/1p6/3P4/2P4P/PP1q1PP1/4r1K1 w - -|g1h2 d2f4 g2g3 f4f2|928|mateIn2
351Cn|2r5/8/5p1R/4p3/4k2N/1P4P1/P1K2n1P/8 w - -|c2b2 f2d3 b2a1 c8c1|940|mateIn2
1mEum|8/8/R7/pr3pkp/8/6P1/5PK1/8 b - -|b5c5 f2f4 g5g4 a6g6|884|mateIn2
2ple1|3r2k1/1R3p2/3rq1p1/4b2p/P7/1Q2B2P/1P3PP1/2R3K1 w - -|b3e6 d6d1 c1d1 d8d1|867|mateIn2
1Jaaz|6k1/p4p1p/3p2pP/2p1P3/2PbQP2/8/1p2B1PK/r7 b - -|b2b1q e4a8 b1b8 a8b8|841|mateIn2
2mVrZ|3qr1k1/pR3pbp/r2P2p1/3Q4/4p3/8/5PPP/3R2K1 b - -|e4e3 d5f7 g8h8 f7g7|807|mateIn2
2j8oc|5r1k/2p3p1/pq5p/1p2p3/8/1BP3QP/PP4P1/3R3K w - -|d1d7 f8f1 h1h2 b6g1|920|mateIn2
0FY0C|1n1k1b1r/Rb1pp1pp/1Nq5/2p2p2/3P4/4P1PK/5PP1/3Q1BNR w - -|d4c5 c6h6 d1h5 h6h5|948|mateIn2
2VKqZ|1r3rkR/3n2p1/1qb3P1/p2p4/2pPp3/2P1P3/P2NB3/K1Q5 b - -|g8h8 c1h1 h8g8 h1h7|860|mateIn2
26JFt|r5k1/ppqn1p2/4p2Q/2bpP1N1/8/6r1/PPP2PP1/R4RK1 b - -|c7e5 h6h7 g8f8 h7f7|979|mateIn2
0T05x|Q1R5/5ppk/p3p2p/1p5r/7B/7K/4q2P/8 b - -|f7f5 c8h8 h7g6 a8e8|961|mateIn2
1SwpQ|6k1/b4pp1/2Q4p/8/P4PNq/2P2R1P/3r4/1R2r2K w - -|b1e1 h4e1 f3f1 e1f1|829|mateIn2
0MoIF|r2q1rk1/pbppb1pn/1p2pp1B/4P2Q/8/2PB4/PP1N1PPP/R3R1K1 b - -|g7h6 h5g6 g8h8 g6h7|956|mateIn2
3ETcr|1k2qb1r/1pp1n1pp/p3Qp2/4p3/4b3/N1P1B3/PP4PP/R2R2K1 b - -|e8c6 d1d8 e7c8 e6c8|953|mateIn2
19OQW|8/1Bp5/2P5/5kp1/R7/6PK/3r4/8 w - -|a4a8 g5g4 h3h4 d2h2|974|mateIn2
1I7Rc|5rk1/p4pp1/8/4pN2/2p1P3/2qr3P/P3Q1P1/5R1K b - -|d3d2 f5e7 g8h7 e2h5|875|mateIn2
3N2Tq|4NQ2/1p6/pkn1p3/8/3pKPP1/5R2/PP2r1q1/4R3 w - -|e1e2 g2e2 f3e3 e2e3|810|mateIn2
43tA3|6k1/1p4p1/p4p1p/2Q1pN2/8/1P1r3P/P2q2PK/8 b - -|g8h8 c5f8 h8h7 f8g7|940|mateIn2
19Vkw|R2Rnk2/2N2ppp/8/8/b4KP1/4PP2/P6P/3q4 b - -|d1c2 d8e8 a4e8 a8e8|865|mateIn2
1HcuU|r5rk/p1R3pp/4p3/8/3P1N2/6QP/Pn3PPK/1q2B3 b - -|b1e1 f4g6 h7g6 g3h4|1187|mateIn2
1w88B|1r6/7P/4R3/5pk1/2P5/r4K1P/5P2/5R2 w - -|f3e2 b8b2 e2d1 a3a1|1127|mateIn2
1iX9K|r4r1k/p6p/2pq1bR1/3b4/8/3B3Q/P1P3PP/5R1K b - -|d5g8 g6g8 f8g8 h3h7|1131|mateIn2
1klXj|k5rr/Pb6/5n2/4p2p/8/1Q4PP/1P3B1K/5R2 w - -|f2g1 f6g4 h3g4 h5g4|1138|mateIn2
3wB8T|7r/p5k1/1rn1p3/q1p3NB/1p2NP2/3P2P1/PPP5/1K5R b - -|b4b3 g5e6 g7g8 e4f6|1143|mateIn2
2y5jJ|r4r2/1q3k2/2p1p1R1/pbPn4/N2P4/K7/1P1Q4/5R2 b - -|f7g6 d2g2 g6h7 f1h1|1180|mateIn2
1kyyf|r1b4r/pp2kp2/2p1p1pp/2P3P1/1PR1Nn1P/P3q3/4B3/3QK2R b K -|h6g5 d1d6 e7e8 e4f6|1007|mateIn2
24WLD|2R1rnk1/p4ppQ/1p6/1P1p1Bq1/1B1Pn3/8/P4PPP/6K1 b - -|f8h7 c8e8 h7f8 e8f8|1177|mateIn2
1NTph|7r/p1k5/P1R2p2/5Pp1/3R4/3P2qp/1PP3B1/7K b - -|c7b8 d4b4 b8a8 c6c8|1191|mateIn2
40fLA|5rk1/4R1p1/8/3p2p1/2pP1qn1/2P2B2/2QN1P2/6K1 w - -|c2g6 f4h2 g1f1 h2f2|1086|mateIn2
3qCcZ|r5k1/p3n2p/6pQ/1pqp3P/3p4/Pr5B/1P1BN3/KR5R w - -|h5g6 b3a3 b2a3 c5a3|1154|mateIn2
2Wk8q|1k5r/1pp2p2/p2q4/2b5/5P1r/2N2KQ1/PP1B2P1/3R1R2 w - -|c3e4 d6d3 d2e3 d3e3|1169|mateIn2
1XaWy|Q4R2/6p1/6kp/2r2q2/3p1n2/6P1/4PPK1/8 w - -|g3f4 f5g4 g2f1 c5c1|1142|mateIn2
02Nya|3k3r/ppp2Bb1/2nRQ2p/q5p1/5p2/8/PPP2BPP/3N2K1 b - -|c7d6 e6d6 d8c8 f7e6|1142|mateIn2
3GhZN|r7/2RR1Ppk/7p/3p4/8/4P1P1/7r/5K2 w - -|f7f8q a8a1 c7c1 a1c1|1178|mateIn2
035m4|4r3/5k2/6R1/5PP1/8/r4K2/4p3/4R3 w - -|f3g4 e8e4 g4h5 a3h3|1138|mateIn2
3KKMc|r1b2rk1/p1q2pp1/1p1bpnn1/3p2N1/2pP2N1/2P1P1BQ/PP3PPP/R3K2R b KQ -|e6e5 g4f6 g7f6 h3h7|1181|mateIn2
1Varn|2r2rk1/ppqn1ppp/4p3/3pb1PP/8/1P1PBQ2/PP2NP2/1K1R3R w - -|h5h6 c7c2 b1a1 c2b2|1111|mateIn2
2gFdb|1k6/1p4p1/2nNQ3/8/3p4/3P4/2P3PK/q7 b - -|a1d1 e6c8 b8a7 c8b7|1127|mateIn2
06skk|4k3/r1p5/5Kpp/2N2b2/2BR4/1Pr4P/8/8 b - -|c3f3 c4f7 e8f8 d4d8|1183|mateIn2
3fiN6|r1bR1nk1/pp3pp1/2p4p/8/4Q3/P1q1P3/1r3PPP/3R2K1 b - -|c3c2 d8f8 g8f8 d1d8|1144|mateIn2
2gwzr|1k6/ppbn1r2/2pq2B1/3p3p/1P1P3Q/P1N3PP/5P2/4R1K1 b - -|d6g6 e1e8 c7d8 h4d8|1315|mateIn2
3fd43|5r2/p4p1p/8/1Pp2R1k/1P5P/1P4P1/1B2p1K1/3r4 b - -|h5g6 f5g5 g6h6 b2g7|1361|mateIn2
41jY1|2R1N2r/1R3pk1/4p2p/3p3K/3q2P1/r6P/3n4/8 b - -|g7h7 b7f7 d4g7 f7g7|1391|mateIn2
39ApR|2r4k/pp2PQ1p/2r3p1/P7/2B5/1P4PP/5PK1/q7 b - -|a1e5 f7f8 c8f8 e7f8q|1276|mateIn2
3kxV9|6k1/6rp/p2p1qpQ/3R4/1p2P3/8/P1PRN3/1K3r2 w - -|e2c1 f1c1 b1c1 f6a1|1338|mateIn2
2peWl|2r3k1/p5p1/2q2p2/4n3/b3P3/1P1P1P2/P1P4P/R1BK1RQ1 w - -|b3a4 c6c2 d1e1 e5d3|1333|mateIn2
0Qvwh|3r1k2/p1R1Qp2/1p4p1/3r1p1p/1p5P/3P4/Pq2B1P1/6K1 b - -|f8g8 e7f7 g8h8 f7h7|1260|mateIn2
1hPsD|4kr2/2pq1B1R/p1n2Q2/8/1pPp4/8/PP6/2K5 b - -|f8f7 h7h8 f7f8 f6f8|1394|mateIn2
0GrCZ|r5k1/6bp/p1p3p1/2NbB1q1/2pQ4/5r2/PP4PP/R3R1K1 w - -|e5g7 f3f1 e1f1 g5g2|1222|mateIn2
19wMX|3r4/3r1pp1/1pk1p1p1/p3P3/P2pKP2/1P1R3P/1P4P1/3R4 b - -|c6c5 d1c1 c5b4 c1c4|1209|mateIn2
0mKLS|r3r1k1/ppp2p1p/6p1/8/2B5/1Pb1PQ1P/q1PRKPP1/7R b - -|c3d2 f3f7 g8h8 f7f6|1396|mateIn2
2Tdk3|5B1Q/8/4k3/8/4pK2/1R4P1/4r3/5q2 w - -|f4g4 f1f5 g4h4 e2h2|1368|mateIn2
3bU8W|N1Q1qr1k/1p4b1/p4n2/3Pp3/1P2Pp1n/8/P3B1K1/2RQ1RB1 w - -|g2f2 f6e4 f2e1 h4g2|1295|mateIn2
0rikd|2kr3r/Qpp2B1p/3p4/6p1/4PpP1/1P1P4/P1q4P/5R1K b - -|c2d3 f7e6 d8d7 a7a8|1291|mateIn2
47nhj|r3r3/pp4p1/2np3p/5R1k/4q2P/P5Q1/6P1/5R1K b - -|g7g5 f5g5 h6g5 g3g5|1219|mateIn2
320K5|r1b2r2/pp4k1/4pq1p/3p3Q/3P2NP/2PB4/PP4P1/6K1 b - -|f6f4 h5g6 g7h8 g6h7|1311|mateIn2
3PabQ|4Qn1k/pp2N1br/1qp3R1/7p/3P3P/1P1n4/P4PP1/1K6 b - -|b6d4 e8f8 g7f8 g6g8|1285|mateIn2
3p1bm|1k6/pp6/2b4p/5p2/3p4/7q/P1R5/3QRK2 w - -|f1g1 h3h1 g1f2 h1g2|1341|mateIn2
1iBuE|1b3rk1/pp3ppp/7q/3Q4/2B3P1/1PP4P/P4P2/4R1K1 b - -|h6h3 d5f7 f8f7 e1e8|1320|mateIn2
2bWoU|4r2k/pQ4Rp/4rn2/8/3q2N1/P7/1P3PP1/5RK1 b - -|f6g4 g7h7 h8g8 b7f7|1369|mateIn2
2geXU|r1b2k2/1pq3pN/2n1p1Qr/p2pP3/3P4/P1P5/5PPP/R3K2R b KQ -|f8g8 h7f6 g8h8 g6e8|1278|mateIn2
35JUo|1k4r1/1pp5/8/p1q1p3/2Pn4/P4Q2/5RP1/5RK1 w - -|f3d5 d4e2 g1h2 g8h8|1424|mateIn2
25Yhz|2r2r1k/1p1n1pR1/4p2p/pP1pP2N/P2P4/6Q1/1n1q2PP/5RK1 b - -|c8c1 g7h7 h8h7 g3g7|1506|mateIn2
07KFG|1k5r/ppp3p1/3bQ3/3pB2r/3P4/2P2RP1/P1P1q1B1/R5K1 w - -|a1f1 h5h1 g2h1 e2h2|1480|mateIn2
3K5pW|5Rk1/1p3p2/r3q3/2p5/1pP1p2p/1P2P3/PQ2bPP1/3R2K1 b - -|g8f8 b2h8 f8e7 h8d8|1437|mateIn2
1HXGs|5r1k/4Np2/1Q6/7R/P4B2/1b4P1/2q2PK1/b2q4 b - -|c2h7 h5h7 h8h7 b6h6|1557|mateIn2
1xhUU|2r4r/p1p5/1pQpP1kp/6p1/5p2/8/P1P3PP/6K1 b - -|g6h7 c6d7 h7g6 d7f7|1406|mateIn2
426nd|r4r1k/2p2ppp/4pB2/n1PqP3/5P2/p5R1/PpQ2P1P/1K4R1 b - -|g7f6 c2h7 h8h7 g3h3|1444|mateIn2
2YX3t|2k3r1/1bppqp2/ppn1p3/8/2NPP3/2PB3r/PP2QP1N/R4R1K w - -|f1g1 h3h2 h1h2 e7h4|1510|mateIn2
3QbjF|2k3r1/pbpp4/1pn2Bq1/3B4/3P4/6P1/PPP4r/R2Q1RK1 w - -|g1h2 g6g3 h2h1 g3h3|1565|mateIn2
0Oukr|6rk/1p4qn/p1n1p2p/3pP3/2pN1P2/P1P3rP/1P1RQ1BK/6R1 w - -|d4e6 g3h3 g2h3 g7g1|1427|mateIn2
2u7oP|4r1k1/4rp1p/5p2/p2Q4/1q3P2/1B5P/1PP3P1/2KRR3 b - -|e7e1 d5f7 g8h8 f7f6|1442|mateIn2
3ACb2|R7/6kp/3N4/1N1p4/4p1PK/5r2/5b2/8 w - -|h4g5 h7h6 g5h5 f3h3|1444|mateIn2
1UW5B|1r6/3p2kR/b1q1p3/4PP2/4nP2/1pp1B3/P1P5/6KR b - -|g7f8 h7h8 f8e7 h1h7|1563|mateIn2
2vjGy|1rbR1rk1/5p1p/p3pp2/2p5/4P3/2pR4/P5PP/7K b - -|c3c2 d3g3 g8h8 d8f8|1405|mateIn2
24ubY|8/5q2/8/5KP1/3B4/8/3Q1pk1/8 w - -|f5g4 f7f3 g4h4 f3h3|1447|mateIn2
3skrr|7Q/pp2kp2/2p1b2p/4p3/2P1P3/2P3PP/q1K1B3/4N2R w - -|c2d3 e6c4 d3e3 a2e2|1551|mateIn2
3Sl53|1r5k/6pp/2rN1b2/4p2Q/2q1P3/8/6PP/1R3R1K b - -|b8b1 h5e8 c4g8 d6f7|1413|mateIn2
1suQR|r4r1k/p4pR1/2pp3p/5P1q/1p1P1n2/1Pn3Q1/P1P2P1B/6RK b - -|c3e2 g7h7 h8h7 g3g7|1492|mateIn2
0AgtT|2r4r/1p1k1ppp/1b1N4/4n3/6b1/4P3/PP3PPP/R3KB1R w KQ -|d6c8 b6a5 b2b4 a5b4|1444|mateIn2
2Z19Q|rn1q1r1k/pp1bBppB/8/3p3Q/3N4/2n5/PPP2PPP/R3K2R b KQ -|d8e7 h7e4 h8g8 h5h7|1573|mateIn2
3yHCT|5k2/3R1pp1/3Np1b1/4P3/3P2pP/3n1NK1/4r3/8 w - -|g3g4 e2g2 g4h3 d3f4|1534|mateIn2
3EHpM|r1b1kb1r/1pN2ppp/p1qp4/8/2Q4B/8/P1PK1P1P/8 b kq -|e8d7 c4f7 f8e7 f7e7|1660|mateIn2
34O4b|4rr1k/p1qn2bp/1p4pN/5p2/3P3P/1Q2B3/P4PP1/1R3K1R b - -|e8e3 b3g8 f8g8 h6f7|1650|mateIn2
3RuKJ|1k1r4/BP1r1ppp/p1p1p3/4P3/P7/3q3P/1Q3PP1/1R4K1 b - -|b8a7 b7b8q d8b8 b2b8|1754|mateIn2
3uRgr|k1Q5/1p3r1p/p3p3/1P1pP3/5q2/7P/P5r1/2R2N1K b - -|a8a7 b5b6 a7b6 c8c5|1624|mateIn2
3rWWu|6k1/p2Q1pp1/2p1rq2/7p/3b4/6N1/P1P2PPP/5RK1 w - -|g3h5 f6f2 f1f2 e6e1|1619|mateIn2
3HOge|r2qkb1r/ppp2ppp/2n2nb1/4p1N1/2B3P1/1QN1PP2/PP1P3P/R1B1K2R b KQkq -|c6a5 c4f7 g6f7 b3f7|1676|mateIn2
1vi66|5k2/pp1bp3/3p1nQ1/q1rN4/4P2P/5P2/PPr1N3/1K4R1 b - -|d7e6 g6g7 f8e8 g7e7|1654|mateIn2
1pOk3|6k1/5ppp/2b1p3/3P4/p2P4/R1Q1PP2/4BKPq/1r6 w - -|d5c6 h2h4 g2g3 h4h2|1707|mateIn2
18v9X|5r1k/p5nP/4p2q/3p3r/2pP4/5PQ1/P3BKR1/8 b - -|g7f5 g3g8 f8g8 h7g8q|1626|mateIn2
2SLPw|8/3R1pk1/6pp/1PQPp3/2P5/3q4/1K1n4/8 w - -|c5b4 d3b1 b2c3 d2e4|1657|mateIn2
3lCoy|r3kbnr/1p3pp1/pBb1Q2p/4P3/4B2P/8/Pq3PP1/2RR2K1 b kq -|f7e6 e4g6 e8e7 b6c5|1606|mateIn2
0H77I|2r2rk1/1p4p1/4p1Q1/p2p4/3q4/PP1B1P2/2P2P2/1K5R b - -|f8f6 h1h8 g8h8 g6h7|1627|mateIn2
2Huoc|rnbq2nQ/ppp5/3k4/3p4/2PPp3/8/P3BPPP/bN3RK1 b - -|c7c6 h8e5 d6d7 e2g4|1768|mateIn2
227fX|3r4/1p3pk1/p1b2b1p/4nB2/8/P3K1PP/1P1NNP2/2R5 w - -|d2e4 d8d3 e3f4 d3f3|1656|mateIn2
3Nlxs|8/PR6/2k1np2/4p1p1/3p3p/2PK1P1P/r5PB/8 w - -|b7f7 e6c5 d3c4 a2a4|1625|mateIn2
40d9Q|r1b2r1k/ppq3B1/3b2Q1/4npN1/2Bpp3/8/PPP2PPP/R3R1K1 b - -|c7g7 g6h5 g7h6 h5h6|1662|mateIn2
1IxDi|4nk1r/1Q2Rp2/1p3P1p/1q4p1/8/7P/6P1/7K b - -|b5c4 e7e8 f8e8 b7e7|1740|mateIn2
23JKM|2n1Qbkr/p1q3pp/2p1P1n1/3p2p1/N7/8/PPP3PP/5RK1 b - -|c7e7 e8f7 e7f7 e6f7|1683|mateIn2
0elA9|3r1rk1/1b2bp2/pqn1N1B1/1p2P3/1P4Q1/P7/5PPP/R2R2K1 b - -|c6e5 g6h7 g8h8 g4g7|1645|mateIn2
3jGNw|rnb1k1nr/ppp3pp/8/3PPp2/3b3q/8/PPP1K1PP/RNBQ1BNR w kq -|g1f3 h4e4 c1e3 e4e3|1654|mateIn2
1acH2|3r3k/4b1q1/2p1Q3/1p2B3/p7/P6P/6PK/8 b - -|e7d6 e6h6 h8g8 h6g7|1747|mateIn2
2l0dH|6k1/pp1Q1p1p/2p3p1/3p4/8/8/PPP1r1PP/1K2qR2 w - -|f1e1 e2e1|404|backRankMate
1ISXF|4r1k1/5ppp/8/pp2P3/3p4/3P3P/1PR2PP1/6K1 b - -|e8e5 c2c8 e5e8 c8e8|433|backRankMate
2TaIl|r1br3k/p1qp2pp/1pQR1p2/4p3/4P3/4BN2/PP3PPP/3R2K1 b - -|d7c6 d6d8 c7d8 d1d8|413|backRankMate
3frCP|6k1/5ppp/Rq2p3/8/1n1P4/4P1P1/2rQBPKP/1r6 b - -|c2d2 a6a8 b6b8 a8b8|569|backRankMate
1zb9Z|r2q2k1/2p2ppp/bp1p4/8/5P2/2P2Q1P/PP3BPK/5r2 b - -|d8f6 f3a8 a6c8 a8c8 f6d8 c8d8|574|backRankMate
0jfQQ|6k1/1p3ppp/p7/8/P7/2Rp3P/2bBrPP1/1N3K2 b - -|c2b1 c3c8 e2e8 c8e8|400|backRankMate
1m8ps|2r1rQ1k/p5pp/4P3/5R2/8/P5qP/1P6/5R1K b - -|e8f8 f5f8 c8f8 f1f8|512|backRankMate
2zaMn|5r2/pkp3Q1/1p1p3p/8/4P3/P7/2P3PP/3R1q1K w - -|d1f1 f8f1|541|backRankMate
0vTpF|3r2k1/6p1/2b4p/b3p3/P7/1P2B3/5PPP/2R3K1 w - -|c1c6 d8d1|418|backRankMate
2rR4W|2q3k1/2p2pp1/p6p/8/2Q2P2/7P/PPPR1PP1/1K2r3 w - -|d2d1 e1d1|446|backRankMate
0URgB|3r3k/pq4pp/4Qr2/3R4/2p1p3/8/P1P2PPP/3R2K1 b - -|f6e6 d5d8 e6e8 d8e8|429|backRankMate
2NE3E|3R4/3P1ppk/7p/3pBb2/1p1P4/5N2/2r2PPP/1R4K1 w - -|b1b4 c2c1 f3e1 c1e1|419|backRankMate
1neAu|2Q4k/3r2pp/8/5p2/3bpP2/Pp2P1P1/1B3K1P/3r4 b - -|d7d8 c8d8|483|backRankMate
1Pn1O|r3rk2/ppq2bp1/7p/4Q3/8/8/PPP2PPP/R1B1R1K1 w - -|e5c7 e8e1|445|backRankMate
3OpBP|6k1/6p1/2n1b2p/2P1p3/2PpPr2/P7/1RQq1rPP/3R1B1K w - -|c2d2 f2f1 d1f1 f4f1|571|backRankMate
2C5SA|rr4k1/5ppp/2p5/b7/P3QB2/1P4P1/2P1RPKP/3q4 b - -|b8e8 e4e8 a8e8 e2e8|527|backRankMate
3CPGi|r4rk1/1pR3pp/p3p3/4p1b1/P1Np4/1P6/3B2PP/4Rq1K w - -|e1f1 f8f1|473|backRankMate
2GMDS|2r1rQ1k/6pp/p7/2P1q3/5R2/1P5P/P5P1/5R1K b - -|e8f8 f4f8 c8f8 f1f8|400|backRankMate
1yy9U|r1r5/6pk/4Qp1p/p7/3P4/8/1R3PPP/1Rq3K1 w - -|b1c1 c8c1 e6e1 c1e1|400|backRankMate
0URFn|6k1/3n1p1p/3p2p1/2pP4/1p2qP2/8/rPP3PP/4Q2K w - -|e1e4 a2a1 e4e1 a1e1|565|backRankMate
32yQk|7k/1p4pp/p3RpbN/8/2P5/1P6/P4PPP/3r2K1 w - -|e6e1 d1e1|400|backRankMate
0kB2g|r5k1/5ppp/8/4p3/p2p4/3bNQP1/5PKP/2r5 b - -|d4e3 f3a8 c1c8 a8c8|745|backRankMate
1Vk3b|3r2k1/5ppp/4pb2/5P2/2qPQ3/2P3P1/1r1B1R1P/4R1K1 b - -|e6f5 e4e8 d8e8 e1e8|629|backRankMate
2Bc8v|rn4k1/pp3ppp/5n2/8/bP6/P2PbN1P/N3BqP1/1KRQ3R b - -|a4d1 c1c8 f6e8 c8e8|720|backRankMate
1Ji4V|r4rk1/ppp3pp/2n2q2/8/3Pb3/2P5/P4PPP/R1BQR1K1 w - -|e1e4 f6f2 g1h1 f2f1 d1f1 f8f1|787|backRankMate
02HAo|Q6B/2r1kp2/2Pp4/p6p/P3n1pq/8/1P3PPP/R5K1 w - -|a1e1 h4f2 g1h1 f2e1|752|backRankMate
1K6NE|2r3k1/1p3ppp/p2Rb3/4p3/4P1PP/2Q5/1PPKN3/q6R b - -|a1h1 c3c8 e6c8 d6d8|731|backRankMate
0DTOh|3r1rk1/3R1p2/p2nN1pq/3p3p/P7/5Q2/1P3PPP/2R3K1 w - -|e6d8 h6c1 f3d1 c1d1|644|backRankMate
1P2KY|2kr1br1/1ppq1p1p/2n1b2p/1P1pP3/1P1P4/2N2N1P/5PPK/R2Q1R2 b - -|c6b4 a1a8|782|backRankMate
1QYbC|r5k1/5ppp/2Q1p3/3p4/1B1P4/2p1P3/5PPP/2q1NK2 b - -|c3c2 c6a8|729|backRankMate
32IPi|5rk1/1p3qp1/1p5B/8/1P1p2r1/P5Q1/5PPP/R5K1 w - -|g3g4 f7f2 g1h1 f2f1 a1f1 f8f1|620|backRankMate
10oHd|5rk1/p5pp/1p1p4/2pR4/2P1r2Q/P7/1q3PPP/3R2K1 w - -|h4e4 b2f2 g1h1 f2f1 d1f1 f8f1|767|backRankMate
0phzy|5r1k/1b4pp/p7/Pp1p4/1Q2p2q/2P4P/1P1N1rP1/3R1RK1 b - -|h4g3 b4f8 f2f8 f1f8|791|backRankMate
3zCVn|5k2/1q2r2p/6p1/p7/2Qb4/5P2/6PP/1R5K w - -|b1b7 e7e1 c4f1 e1f1|755|backRankMate
2sdzD|4r1k1/1R2Rppp/8/8/8/8/3r2PP/6K1 b - -|e8e7 b7b8 d2d8 b8d8 e7e8 d8e8|663|backRankMate
48Xi9|3rr1k1/4qp2/b1n2n1Q/p3P3/Ppp5/7P/1PB2PPB/3RR1K1 w - -|e5f6 e7e1 d1e1 e8e1|622|backRankMate
2DkXX|4r1k1/3r1ppp/p7/2R1R3/Ppp5/3P4/1PP3PP/7K b - -|e8e5 c5c8 d7d8 c8d8 e5e8 d8e8|684|backRankMate
3Oiy6|3qr1k1/6bp/Q4pp1/1Nr5/5BB1/1b6/1P1N1PPP/3R2K1 w - -|d2b3 d8d1 g4d1 e8e1|742|backRankMate
2tAD0|5r1k/2p2Rp1/1pP4p/p2QP3/2B1p3/6P1/6PP/4q2K w - -|c4f1 e1f1 f7f1 f8f1|636|backRankMate
236Lz|2R3k1/3r1ppp/p2r4/1p2n3/1P6/P3P1P1/5PP1/3R2K1 b - -|d7d8 c8d8 d6d8 d1d8|663|backRankMate
1IIxW|r5k1/1b2rppp/p7/2p1q3/8/1P6/P1PQ2PP/3RR2K b - -|e5f6 d2d8 a8d8 d1d8 e7e8 e1e8|641|backRankMate
1NauH|2r5/6kP/5p2/3pr3/6P1/1P5Q/PP6/K1q2R2 w - -|f1c1 c8c1|667|backRankMate
3F9hp|5r2/5pk1/pq1N1rpp/1p1QR3/1P6/8/1PP2PPP/3R2K1 w - -|e5e7 b6f2 g1h1 f2f1 d1f1 f6f1|870|backRankMate
3yG1w|5r1k/6p1/4Q2p/8/8/8/2q2PPP/r4RK1 w - -|f1a1 c2f2 g1h1 f2f1 a1f1 f8f1|824|backRankMate
2UOW5|2r3r1/3k1p2/p3pP1p/3p3N/1p2n1P1/3R4/PPP2qQP/1K2R3 w - -|g2e4 f2c2 b1a1 c2c1 e1c1 c8c1|979|backRankMate
2zQ8p|8/pp2Qrk1/4p1p1/8/8/8/Pq4PP/3R2K1 w - -|e7e6 b2f2 g1h1 f2f1 d1f1 f7f1|947|backRankMate
1O5Rh|1k2rb2/ppp3p1/7r/5Q1p/2P5/1P3p1P/2PP1K2/q3R1R1 b - -|e8e1 f5f8 e1e8 f8e8|962|backRankMate
0lLWg|4r1k1/1P3ppp/1p4b1/1N3nQ1/q7/5B2/1P4PP/3R3K w - -|b5c7 a4d1 f3d1 e8e1|838|backRankMate
3XVqG|2k5/ppp2p2/2b5/4PNp1/8/P5r1/8/3R1K2 b - -|g3h3 f5e7 c8b8 d1d8|991|backRankMate
334cT|2k4r/ppp2ppp/8/bPP2N2/1r2P3/7P/5PPK/3R4 b - -|h8d8 f5e7 c8b8 d1d8|967|backRankMate
2fNjb|5rk1/7p/1p4p1/pN2p3/P1p5/4P3/1QPq2PP/R5K1 w - -|b2e5 d2f2 g1h1 f2f1 a1f1 f8f1|982|backRankMate
3thwR|1r2kn1Q/p3b3/4pB2/3p4/2pP3P/2q5/P3PPB1/R3K1R1 w Q -|e1f1 c3a1|849|backRankMate
3apkB|8/3Q2pp/4ppk1/3p4/3Pn3/P3P3/1Pq2PPP/4R1K1 w - -|d7e6 c2f2 g1h1 f2e1|825|backRankMate
16iWU|6k1/Q3n1p1/2P1Nr2/3p3p/4p3/8/P2q1PPP/1R4K1 w - -|a7e7 d2f2 g1h1 f2f1 b1f1 f6f1|922|backRankMate
1EHR8|1r5k/5pp1/1n1Np2p/2Q1P3/1R6/8/q4PPP/1R4K1 w - -|b4b6 a2b1 b6b1 b8b1 c5c1 b1c1|875|backRankMate
0LXoM|3r1rk1/1p5p/p5p1/3NR3/8/6Q1/PPq2PPP/R5K1 w - -|g3b3 c2f2 g1h1 f2f1 a1f1 f8f1|986|backRankMate
2zc7R|5r1k/p3Q1pp/1p6/4P3/2P5/1P6/P1q2rPP/R4RK1 w - -|f1f2 c2f2 g1h1 f2f1 a1f1 f8f1|961|backRankMate
17Qxp|4k3/p1r2p1p/1p4p1/3pP3/3Pn1P1/4R2P/PP6/1K3R2 w - -|f1c1 e4d2 b1a1 c7c1|979|backRankMate
2RxjF|r4r1k/pp4pp/2pPQ3/8/8/4PN2/PP4PP/2n3K1 w - -|f3e5 c1e2 g1h1 f8f1|885|backRankMate
2oxgZ|r5k1/1p1r1ppp/1Qp1p1q1/8/8/8/P4PPP/3R1RK1 b - -|a8d8 b6d8 d7d8 d1d8|892|backRankMate
23FBF|r4rk1/p5pp/4R3/3p4/7q/4P3/PP4PP/R2Q2K1 w - -|d1d5 h4f2 g1h1 f2f1 a1f1 f8f1|996|backRankMate
0OA31|2r3kr/4Rppp/Q7/7P/2pP1K2/4NPB1/P2q2bP/8 b - -|g2h3 a6c8 h3c8 e7e8|840|backRankMate
3tMEW|1r4k1/5ppp/5q2/QN1p4/2b1n3/1p3N2/5PPP/4R1K1 b - -|b8b5 a5a8 b5b8 a8b8 f6d8 b8d8|873|backRankMate
3viPc|2rr2k1/p4Qpp/1p6/1q6/1P6/P5P1/7P/3R1RK1 b - -|g8h8 d1d8 c8d8 f7f8 d8f8 f1f8|1107|backRankMate
3QyVC|r1b2nk1/qp4pp/p2p4/3N4/2P5/3p4/PP1QB1PP/5R1K b - -|d3e2 d5e7 g8h8 f1f8|1168|backRankMate
3S94T|r2q2k1/ppp2pp1/6n1/3p1bPQ/5P2/2P1r3/PP1N1KP1/R6R b - -|e3e7 h5h7 g8f8 h7h8 g6h8 h1h8|1160|backRankMate
1b6YG|6k1/2QP2pp/p7/1p2p3/3r4/5PN1/P2q2PP/2R4K w - -|g3e4 d2d1 c1d1 d4d1|1085|backRankMate
0md9A|3r3k/p2P1Qpp/1p6/2p3P1/8/P4P1q/5b1P/3R3K b - -|f2g3 f7e8 d8e8 d7e8q|1147|backRankMate
1WqP2|5rk1/2p2Qpp/p1B5/8/3PR1Pq/2P4b/Pr3P1P/R5K1 b - -|f8f7 e4e8 f7f8 c6d5 g8h8 e8f8|1191|backRankMate
2hdoT|4r1kr/p1pp3p/1pn2bp1/8/2Pq1Q2/8/PP3PPP/R1B1R1K1 w - -|f4d4 e8e1|1161|backRankMate
2rDVs|2r3k1/6p1/p3p2p/1p2P2P/3P1P2/6Q1/PP1q4/1K5R w - -|h1g1 d2c2 b1a1 c2c1 g1c1 c8c1|1148|backRankMate
40IeP|r5k1/p1R2ppp/1n3q2/8/3r1N2/1P3Q1P/P4PP1/2R3K1 b - -|f6f4 f3a8 b6a8 c7c8 d4d8 c8d8|1010|backRankMate
2X3Qc|2r2r1k/7p/p5p1/2Q1R3/8/2P5/1q3PPP/4R1K1 w - -|c5b4 b2f2 g1h1 f2f1 e1f1 f8f1|1178|backRankMate
1EH2y|1r4k1/2Q2ppp/4b3/p2p4/3q4/1P6/P1P5/1K2R3 b - -|b8c8 c7c8 e6c8 e1e8|1187|backRankMate
1LhNg|2kr2r1/5pPp/2p1b3/1P6/8/6Q1/1Pp2PPP/q4RK1 w - -|f1a1 d8d1 a1d1 c2d1q|1043|backRankMate
0H27F|3r2k1/5ppp/p3p3/8/4N3/8/QP1p1qPP/2R4K w - -|c1d1 f2e1 d1e1 d2e1q|1198|backRankMate
48jPg|5rk1/ppp3pp/3ppq2/4n3/4P3/2N2N2/PPP3PP/R1BQ2K1 w - -|f3e5 f6f2 g1h1 f2f1 d1f1 f8f1|1118|backRankMate
0hYkB|1rr3k1/5pp1/p2Qp2p/P2p2q1/1p1P4/1PP5/2R2PPP/2R3K1 w - -|c3b4 g5c1 c2c1 c8c1|1072|backRankMate
3IrGG|r6k/1R4pp/2p5/4Q3/8/p4P2/2q3PP/K7 b - -|c2g6 b7b8 a8b8 e5b8 g6e8 b8e8|1133|backRankMate
3GJHh|QB4k1/3K1ppp/4p3/8/1p6/6P1/1P1p3P/2r5 b - -|d2d1q b8d6 c1c8 a8c8|1188|backRankMate
46Gdv|r1r3k1/p1R2ppp/2Q1p3/3p4/3P4/2P1P3/P1q2PPP/5RK1 b - -|c8c7 c6a8 c7c8 a8c8|1165|backRankMate
17Pmu|8/3kbQ1p/p3p3/3p1p2/5q2/7R/PP4PP/2rR3K w - -|h3d3 f4f1 d1f1 c1f1|1087|backRankMate
3drzR|3r2k1/p1Q2ppp/8/8/3r4/8/P2pq1PP/3R1R1K b - -|d8e8 c7f7 g8h8 f7f8 e8f8 f1f8|1129|backRankMate
45ylq|5r1k/p5pp/1p6/3Q4/8/8/PP2q1PP/R5K1 w - -|a1d1 e2f2 g1h1 f2f1 d1f1 f8f1|1177|backRankMate
17Sib|k2r3r/pp1n2pp/1p6/3QP3/1P3q2/P4P1P/2R2PK1/2R5 b - -|d7e5 d5d8 h8d8 c2c8 d8c8 c1c8|1298|backRankMate
1fUHL|5rk1/2p2rpp/1pn5/p3p3/5n2/2PP2N1/P1PB2PP/4RRK1 w - -|g3e4 f4e2 g1h1 f7f1 e1f1 f8f1|1339|backRankMate
2dB9V|r1b2rk1/p1B2ppp/1pqQ4/8/8/2P5/P1P2PPP/R3R1K1 b - -|c6c3 d6f8 g8f8 c7d6 f8g8 e1e8|1381|backRankMate
1A1F4|3r3k/5pp1/p3pn2/1p1q4/7P/4PNQ1/PP3PP1/1K5R w - -|f3g5 d5d3 b1a1 d3d1 h1d1 d8d1|1390|backRankMate
2AnGQ|2r2bk1/1b4pp/p2p4/1p1Nn1P1/4P3/4Bn2/PPP2R1P/1K3R2 b - -|f3h4 f2f8 c8f8 d5e7 g8h8 f1f8|1339|backRankMate
2vLaV|3r4/5ppk/p3p2p/1p1qP3/5P2/2P2Q1R/PP4PP/3r1R1K w - -|f3d5 d1f1|1234|backRankMate
05HoS|r3k1nr/pp2npp1/2p4p/4q2P/6b1/2N1B3/PPPQB1P1/3R2KR b kq -|g4e2 d2d7 e8f8 d7d8 a8d8 d1d8|1208|backRankMate
29fdj|3r2k1/p2r1pp1/1p2p2p/2q5/4Q3/P3P3/1P3PPP/R4RK1 w - -|f1c1 c5c1 a1c1 d7d1 c1d1 d8d1|1309|backRankMate
1XGnz|1k3b1r/pp4p1/8/P2qNp2/8/1P5P/5PP1/2RR2K1 b - -|d5a5 e5d7 b8a8 c1c8|1283|backRankMate
0suc4|2Rr3k/6pp/p3Q3/1p4q1/4P3/PP4P1/5n1P/6K1 b - -|f2d1 e6e8 d8e8 c8e8|1294|backRankMate
1RLAP|4rQk1/p5pp/1bN5/3pN3/2pPb2P/2P3P1/PP1q2P1/R4RK1 b - -|e8f8 c6e7 g8h8 f1f8|1260|backRankMate
0BmZC|2k4r/ppp2Qp1/8/4P3/6rp/2P3Bq/PP3P2/3R1RK1 b - -|h4g3 f7d7 c8b8 d7d8 h8d8 d1d8|1278|backRankMate
0MrSh|5rk1/4b3/p2p3Q/1p2n3/4R3/P7/1Pq2PPP/3R2K1 w - -|d1e1 c2f2 g1h1 f2f1 e1f1 f8f1|1293|backRankMate
1FAC7|2kr1b2/pp4p1/2p2nB1/3qn3/5B2/6Q1/PPP2PP1/2K4R w - -|f4e5 d5d2 c1b1 d2d1 h1d1 d8d1|1278|backRankMate
3W0hd|8/1Q3ppk/7p/5P2/2r3P1/1R5P/PP2q3/1K1R4 w - -|b7d7 e2c2 b1a1 c2c1 d1c1 c4c1|1345|backRankMate
31txr|2k4r/ppp2p2/4q3/5p2/4P1p1/2NQ4/PPP2PPb/3R3K b - -|e6h6 d3d7 c8b8 d7d8 h8d8 d1d8|1209|backRankMate
2ckNP|3r4/1k3ppp/4p3/4N3/Pn1r2P1/8/4PPRP/R3K3 w - -|a1b1 d4d1 b1d1 b4c2 e1f1 d8d1|1323|backRankMate
0MqQ9|3r1k2/ppQ2ppp/8/8/8/8/1q3PPP/4R1K1 b - -|b2d2 c7e7 f8g8 e7e8 d8e8 e1e8|1208|backRankMate
0ZLe0|1k3r2/1pp3p1/1pn2q1p/1N6/P3Q3/2P3P1/6PP/4R1K1 w - -|c3c4 f6f2 g1h1 f2f1 e1f1 f8f1|1373|backRankMate
2QmZX|2r4k/pp4pp/2n1B3/3Q4/8/4P3/Pq4PP/5RK1 b - -|c8d8 d5d8 c6d8 f1f8|1248|backRankMate
12lLu|3r2k1/p1r2pp1/4p2p/2qpN3/1p4P1/2P2Q1R/PP4P1/1K1R4 w - -|c3b4 c5c2 b1a1 c2c1 d1c1 c7c1|1233|backRankMate
23ZA0|4rr1k/6p1/p6p/1p2Q3/8/2P5/PP3qPP/R3R2K w - -|e5g3 e8e1 a1e1 f2f1 e1f1 f8f1|1449|backRankMate
0NYWd|2r3k1/1p1Q1ppp/p5n1/8/P2Pq3/1P5P/1B4P1/5R1K b - -|c8c2 d7f7 g8h8 f7f8 g6f8 f1f8|1490|backRankMate
1aDC6|1r3r1k/p5b1/4Qqp1/2pp2N1/8/2n5/PP4PP/R1B1R1K1 w - -|b2c3 f6f2 g1h1 f2f1 e1f1 f8f1|1403|backRankMate
0VLNl|4r1k1/ppp4p/2b2pp1/6q1/8/1PQ2P2/PB4PP/R5K1 w - -|c3f6 g5e3 g1h1 e3e1 a1e1 e8e1|1524|backRankMate
2Z9Nb|4r1k1/pQ2br1p/1p2R1p1/6B1/8/2P5/P2q1PPP/4R1K1 w - -|g5e7 d2f2 g1h1 f2f1 e1f1 f7f1|1403|backRankMate
0V5kF|3r3k/1Q3p1p/pb2p3/2p2p2/b4N2/1Nq1P3/5PPP/2R3K1 w - -|b7b6 c3c1 b3c1 d8d1|1473|backRankMate
183cN|2r4k/2r3pp/p2pQ3/4p3/2P5/8/P2q1PPP/2RR2K1 b - -|c7c4 e6c8 c4c8 c1c8|1487|backRankMate
0dSM2|1k3r2/pp6/8/7p/8/1PBRP3/P4qPK/3R4 b - -|f8g8 c3e5 b8a8 d3d8 g8d8 d1d8|1404|backRankMate
1fLNE|2krr3/ppp2pb1/7p/2pNp1p1/1nq1P3/5P1P/PPPQN1P1/2KRR3 b - -|c4a2 d5e7 c8b8 d2d8 e8d8 d1d8|1427|backRankMate
3SMb5|2r1r1k1/pp3pb1/1n1N4/3Pp3/q3P1n1/8/PP2Q1P1/1K1RB2R w - -|e2g4 a4c2 b1a1 c2c1 d1c1 c8c1|1429|backRankMate
01Zuf|3n2k1/pR4pp/8/qB1p4/3Pn1Q1/5N1P/5PPK/2r5 b - -|d8b7 g4e6 g8h8 e6e8|1459|backRankMate
3A5g9|3r3k/5bpp/8/1RB2Q2/8/2qP4/2P2PPP/rR4K1 w - -|f5f7 c3e1 b1e1 a1e1|1436|backRankMate
3n6yW|3r2k1/ppp2p1p/5pn1/8/4B3/2P1PQ2/Pq1r1PPP/R1R3K1 w - -|f3f6 b2c1 a1c1 d2d1 c1d1 d8d1|1405|backRankMate
1egmP|3r2k1/p1Q2ppp/3r4/8/2Pp2P1/PP2qn1P/1B5b/1K1R4 b - c3|d4c3 c7d8 d6d8 d1d8 e3e8 d8e8|1409|backRankMate
3dhUY|2k2r2/pp3p2/8/3R4/4p1P1/4q2P/PPPQ4/2K5 b - -|e3h3 d5c5 c8b8 d2d6 b8a8 d6f8|1525|backRankMate
2W3eT|1rbrnnk1/1pq1b1pp/p7/3p2P1/P2N2B1/2N1BQ2/1PP4P/R4RK1 b - -|c8g4 f3f7 g8h8 f7f8 e7f8 f1f8|1436|backRankMate
224Lc|Q1b3k1/p3nppp/5q2/8/2p2P2/P1p5/1PPr1PPP/R3R1K1 b - -|f6f4 a8c8 e7c8 e1e8|1499|backRankMate
1hMUP|Qn2r1k1/p4ppp/1b1p1q2/8/8/2N2N2/PP3nPP/R1B2RK1 w - -|f1f2 e8e1 f3e1 f6f2 g1h1 f2e1|1503|backRankMate
0z3lT|6k1/1b3ppp/2p1r3/8/3Pp3/2r1P3/2B3PP/RR4K1 b - -|c3c2 a1a8 b7a8 b1b8 e6e8 b8e8|1506|backRankMate
2q4SP|r1b3k1/ppp3pp/1b2P1n1/3N2B1/8/8/PPQ2qPP/3R3K b - -|f2c2 d5e7 g8h8 d1d8 g6f8 d8f8|1532|backRankMate
1vGno|2r1k2r/pp3pp1/4p2p/3p2NQ/1P3q2/P7/2n1RPPP/2R3K1 w k -|c1c2 f4c1 c2c1 c8c1 e2e1 c1e1|1458|backRankMate
0px1q|5r1k/6p1/3pB1p1/2pP4/2P5/2B1b2n/1P4PP/R5K1 w - -|g1h1 h3f2 h1g1 f2d1 g1h1 f8f1|1757|backRankMate
1SsBG|r5k1/5p2/7p/3R1p2/3P1P2/PqQ5/5PPP/1rR3K1 w - -|d5c5 b3d1 c1d1 b1d1 c3e1 d1e1|1611|backRankMate
3ypqa|7k/p4r1p/Pp1p4/4p3/2q2B2/6Q1/1P4PP/5R1K w - -|f1c1 c4c1 f4c1 f7f1|1789|backRankMate
3UXKO|5rk1/pp4p1/2p4p/P3p3/1P2P1Q1/2P5/3q2PP/R5K1 w - -|a1d1 d2f2 g1h1 f2f1 d1f1 f8f1|1606|backRankMate
2XxLn|r1b2rk1/pp3p1p/4pnp1/4N3/3q4/3B2Q1/P1PR1PPP/R5K1 w - -|d3g6 d4a1 d2d1 a1d1|1627|backRankMate
0gS1Q|r3r1k1/ppQ2p1p/3P2p1/8/5P2/2N2R2/PPqb2PP/3R3K w - -|d6d7 c2d1 c3d1 e8e1 f3f1 e1f1|1627|backRankMate
3Cw0S|3r2k1/5ppp/1Qn2b2/1BP5/q2p4/6P1/5P1P/4R1K1 b - -|a4b4 b6d8 c6d8 e1e8|1753|backRankMate
3uceZ|6nk/6p1/8/R4p1p/P7/2P2PQ1/4q1PP/3rR2K w - -|a5e5 e2f1 e1f1 d1f1|1634|backRankMate
1sGpF|r2r2k1/ppp1qpp1/1n2p1n1/6PQ/2PP4/2PBB3/P2K1P2/7R b - -|c7c5 h5h7 g8f8 h7h8 g6h8 h1h8|1716|backRankMate
1tuNG|5rk1/p3R1pr/1pp2RQ1/8/3q4/7P/P5B1/7K b - -|f8f6 e7e8 f6f8 g6e6 g8h8 e8f8|1700|backRankMate
49Wk2|3r3k/3Nbppp/4p3/4P3/2Q1K2n/2PR1R2/6qP/8 b - -|d8d7 c4c8 e7d8 c8d8 d7d8 d3d8|1619|backRankMate
26bUW|8/6pk/p3R2p/5r2/5q2/3r4/1PQ2PPP/6K1 w - -|c2d3 f4f2 g1h1 f2f1 d3f1 f5f1|1641|backRankMate
1CBNi|2kr3r/pppq1ppp/5b2/8/1nB5/N3Q3/PP2NPPP/R3K2R w KQ -|e3a7 d7d2 e1f1 d2d1 a1d1 d8d1|1694|backRankMate
3j0dG|3r2k1/1n4pp/1pQ3q1/3N1R2/2P3P1/r4P2/7P/3R2K1 b - -|g6c6 d5e7 g8h8 d1d8 b7d8 f5f8|1784|backRankMate
3hcg9|r4knr/1b3ppp/4p3/pBP5/1n6/1P2PN2/3Q1PPP/q1BR2K1 b - -|b7f3 d2d6 g8e7 d6d8 a8d8 d1d8|1601|backRankMate
1SQlJ|R7/1p5p/1k2p3/1b2q3/1Q6/P7/6PP/6K1 w - -|a3a4 e5e3 g1h1 e3c1 b4e1 c1e1|1687|backRankMate
0gF7p|1B1R3k/1b3rpp/4Qbn1/8/2P5/1P6/2r3PP/5R1K b - -|f6d8 e6e8 g6f8 e8f8 f7f8 f1f8|1754|backRankMate
3g137|8/p2QP3/6pk/2P2r2/3P4/8/P3N1PP/4qBK1 w - -|e2g3 e1f2 g1h1 f2f1 g3f1 f5f1|1683|backRankMate
2l7l0|5r1k/p6p/4Q1p1/1R6/2p1p3/2PqP3/PP1p2PP/3R2K1 w - -|b5d5 d3e3 g1h1 e3e1 d1e1 d2e1q|1657|backRankMate
1ADWs|2r1k2r/pp2n1pp/5p2/1b6/q2nP3/3Q1N2/PP3PPP/1K1R1B1R w k -|d3d4 a4c2 b1a1 c2c1 d1c1 c8c1|1601|backRankMate
097wk|2r3k1/p3Qp1p/1p2p1p1/4P3/q4P2/6P1/PP5P/1K1R4 w - -|e7d7 a4c2 b1a1 c2c1 d1c1 c8c1|1610|backRankMate
24mgE|2r2k2/1K3p2/5Q2/pp2pN2/P3P3/2P4P/1P1r1q2/8 b - -|d2d7 b7c8 f2c5 c8d7|593|hangingPiece
40mS4|1k2r3/1p6/4p3/p3P2p/P7/5q2/1P1p2Q1/6RK b - -|e8g8 g2f3 g8g1 h1g1|503|hangingPiece
1jhes|7r/q3Pp2/7k/1p4p1/p1p1Q2r/1P3N2/1PPN4/2K3R1 w - -|f3h4 a7g1 d2f1 g1f1|552|hangingPiece
20c3r|6k1/8/3p2p1/3bqpPp/8/4QB2/7P/6BK b - -|e5e3 f3d5 g8f8 g1e3|769|hangingPiece
2Vde7|8/8/8/3k4/8/4BK1p/2p2P2/7r b - -|h1c1 e3c1 h3h2 f3g2 h2h1r g2h1|775|hangingPiece
3pK7l|2r3k1/1p3ppp/3b1n2/p5Qq/8/2N2N1b/1P4P1/2R2R1K b - -|h3g2 h1g2 h5g5 f3g5|746|hangingPiece
18oXE|4k3/5p2/P2Q4/2ppbp2/8/8/6Pp/7K w - -|d6b8 e5b8 a6a7 b8a7|733|hangingPiece
0skEg|8/8/3k2Np/1p1p3P/2p4r/2P1K3/8/8 b - -|d6c5 g6h4 b5b4 c3b4|786|hangingPiece
1Uvqy|8/pkp5/1p1p4/1P6/P1PR3P/8/3pK3/7r b - -|h1h4 d4h4 d2d1q e2d1|780|hangingPiece
2PbVC|r1bqk1r1/1pp1np1p/5B2/pPb1p3/P1B1P3/2P5/5PPP/RN1QK2R w KQq -|c4f7 e8f7 d1d8 g8d8|681|hangingPiece
30K1m|6k1/8/6pp/8/5P2/2b3P1/1p5P/1N5K b - -|g8f7 b1c3 b2b1q c3b1|669|hangingPiece
0935i|r4rk1/pb3p1p/5p2/3qp3/8/3B4/PP1Q1PPP/2R2RK1 w - -|d3h7 g8h7 d2d5 b7d5|694|hangingPiece
2Dlp0|r2r4/3bkp1p/p2Rp3/4p3/1p6/2N2PP1/PPP4P/1K1R4 w - -|c3a4 d7a4 d6d8 a8d8 d1d8 e7d8|785|hangingPiece
0Bv81|8/7p/5pk1/1pp3p1/8/7Q/1P3PPP/r2rN1K1 w - -|g2g4 d1e1 g1g2 e1g1|714|hangingPiece
0EUQb|8/8/8/6PK/3b4/7P/1pk5/1R6 w - -|g5g6 c2b1 g6g7 d4g7|751|hangingPiece
1ktVR|8/2P1r3/PK6/6p1/8/8/8/4k3 b - -|e7c7 b6c7 g5g4 a6a7 g4g3 a7a8q|763|hangingPiece
1Nw8u|1rr3k1/p4pbp/4p1p1/q1Rp1b2/3P4/1B2B1Q1/PP3PPP/5RK1 b - -|c8c5 g3b8 c5c8 b8c8|721|hangingPiece
3wwdb|r3k2r/p2npp2/2pp1n1p/1q3P2/1pNPP1p1/2B5/PP2Q1PP/1R3R1K w kq -|c4d6 e7d6 e2b5 c6b5|682|hangingPiece
1hDS3|3r1rk1/pp3p1p/2p3pb/3q4/3Q4/1P2PNPP/P5P1/2RR2K1 b - -|h6e3 d4e3 d5d1 c1d1|798|hangingPiece
2woxs|r1b2rk1/pp4pp/2pbp3/4N3/3P1qQ1/3B4/PPP4P/R3K2R w KQ -|d3h7 g8h7 g4f4 f8f4|760|hangingPiece
2wNcu|6k1/p4ppp/8/2p5/8/P1P5/2Pr1rPP/3R1RK1 w - -|f1f2 d2d1 f2f1 d1f1|683|hangingPiece
156or|8/kr2Qpb1/p2p4/2q5/1NPp4/1R1P2Pp/4PP1P/6K1 w - -|b4c6 c5c6 e7b7 c6b7 b3b7 a7b7|706|hangingPiece
1ibDp|r6k/2p2pb1/2Np2pp/2n1p3/1QP1P3/5N2/p4PPP/R5K1 w - -|b4b3 c5b3 a1a2 a8a2|785|hangingPiece
0wIPf|r1bqkb1r/pp3ppp/2n2n2/2PBp3/8/6P1/PPP1PP1P/RNBQK1NR w KQkq -|d5f7 e8f7 d1d8 c6d8|780|hangingPiece
3exgl|1rb1rk2/p1q4p/3p1pp1/2pP1PN1/2Pb2P1/P2Q1B2/7P/2R1R2K w - -|g5h7 c7h7 e1e8 f8e8|987|hangingPiece
3ndCD|4k3/1P3R2/4p1p1/4P3/1r3P2/5K2/8/8 w - -|f3g4 e8f7 b7b8q b4b8|988|hangingPiece
2icO4|5rk1/2P2pp1/7p/4b3/3p1Q2/6P1/4qP1P/2R3K1 w - -|f4e5 e2e5 c7c8q f8c8 c1c8 g8h7|996|hangingPiece
40Qba|8/8/p3K3/8/2P5/1P4p1/P4k2/4N3 w - -|c4c5 f2e1 e6d7 g3g2 c5c6 g2g1q|917|hangingPiece
48sx6|3q2k1/p4pp1/1p3b2/3B2P1/b7/B7/1PrQ3P/4R1K1 w - -|d5f7 g8f7 d2d8 f6d8|977|hangingPiece
05Jvu|3qk1nr/1b1p1pp1/p2Pp3/1p1P3p/5B2/2rB1QP1/PP3P1P/R3R1K1 w k -|d5e6 b7f3 e6d7 e8d7|890|hangingPiece
2B99n|8/1p6/p1p5/2k3p1/P4P2/1BP2Kn1/1P4r1/7R b - -|g3h1 f3g2 g5f4 g2h1|921|hangingPiece
2Ctoo|5k2/6pp/1q6/p1bp4/Pp1Nn3/3QB3/1PP3PP/7K w - -|d4e6 b6e6 e3c5 e4c5|891|hangingPiece
3resO|8/8/8/8/pKP5/2r5/8/5k2 b - -|a4a3 b4c3 a3a2 c3b2 a2a1q b2a1|843|hangingPiece
1120T|8/8/1p3kp1/1P1N4/2P3K1/p3bP2/8/8 b - -|f6g7 d5e3 a3a2 e3c2 a2a1q c2a1|887|hangingPiece
42VMr|4rr1k/p1b2N1p/3q4/1p1b1pQ1/6p1/2P5/PP3PPP/3RR1K1 b - -|f8f7 e1e8 f7f8 e8f8 d6f8 d1d5|913|hangingPiece
2qUIQ|8/8/2p5/1p3n2/p4K2/P1P2N2/1P4pk/8 b - -|h2h1 f4f5 g2g1q f3g1|910|hangingPiece
2Nzoi|8/1pp1k3/4P3/p3K1P1/1PB5/2P4p/P4r2/8 b - -|f2e2 c4e2 h3h2 e2f3 h2h1q f3h1|902|hangingPiece
21bo6|8/8/1n1krQP1/1pp5/p2p4/3P4/1PP3B1/6K1 w - -|g2h3 e6f6 g6g7 f6g6|988|hangingPiece
0JmGo|1r4k1/5ppp/q3p3/8/p7/P1P5/3QRPPP/6K1 b - -|a6e2 d2e2 b8b1 e2f1|935|hangingPiece
3xafO|8/8/1p4kp/1P1K4/8/3n4/4N1p1/8 b - -|d3f4 e2f4 g6f5 f4g2|889|hangingPiece
3MmE7|1r3rk1/p5p1/2q3n1/2p1pNQ1/2PpP1P1/3P2P1/P4PK1/7R w - -|g5g6 c6g6 f5e7 g8f7 e7g6 f7g6|801|hangingPiece
3yoYO|8/3N4/1pk2P2/p6p/8/5rP1/6KP/8 w - -|g2f3 c6d7 f6f7 d7e7 f7f8q e7f8|984|hangingPiece
23SRS|r1b4k/pp4qp/n1pp1n1Q/5pN1/2PP4/P1N4P/1P3P2/1BK1R3 w - -|h6h5 f6h5 e1e8 g7g8|863|hangingPiece
3iUwK|R7/5pk1/4p2p/2P1r2P/3K4/6p1/8/8 b - -|e5c5 d4c5 g3g2 a8a1|917|hangingPiece
3jMe9|3r1rk1/ppp2pp1/2n4p/3P1b2/2B4q/8/PP3NP1/R2QR1K1 b - -|c6e5 e1e5 h4c4 e5f5|882|hangingPiece
2MQZ2|8/7q/2k3p1/8/4Pb2/8/P1R4P/2B4K b - -|c6d6 c1f4 d6e6 c2c6 e6f7 c6c7|1173|hangingPiece
2RbCo|r1b2rk1/pp3ppp/2n1p3/3q4/3b1P2/2P1BQ2/PP4PP/RN3RK1 w - -|f3d5 d4e3 g1h1 e6d5|1070|hangingPiece
20Fpb|1rr3k1/5ppp/3qp3/8/1RQP4/4P2P/1R3PP1/6K1 b - -|b8b4 c4c8 d6f8 c8f8 g8f8 b2b4|1116|hangingPiece
3tWPY|8/5pkp/1p1P2p1/1P2p3/2Q1P3/2Nn1PqP/4K3/8 b - -|g3f2 e2d3 f2f1 c3e2|1171|hangingPiece
2aiVq|8/5k2/3P4/8/5P1B/4K1Pp/7r/8 b - -|h2e2 e3e2 h3h2 d6d7 h2h1q d7d8q|1195|hangingPiece
15gpn|8/5rk1/6pp/1Q1p1p2/3b4/1Np4P/3q1PP1/5RK1 b - -|d2b2 b3d4 b2b5 d4b5|1161|hangingPiece
0YOrc|r1b2rk1/p1p2ppp/2p5/8/2BPp3/2P1nq2/PP1K1P2/RN1Q2R1 w - -|d1f3 e3c4 d2e2 e4f3|1189|hangingPiece
13P8B|r3k2r/pp2bpp1/1qn1p2p/3pNb2/3Pn3/1PPB1N1P/P2B1PP1/R2QK2R b KQkq -|e4f2 e1f2 f5d3 e5d3|1137|hangingPiece
1hPUL|6k1/pp2rp1p/5npQ/1B1pb1N1/1B3PbP/4p1K1/P5P1/2r5 b - -|f6h5 g3g4 e5g7 h6h7|1126|hangingPiece
1OJlQ|6rk/2R5/2pp3p/1p6/p1nPP2P/P1N2p2/1PP2Pr1/2K2R2 b - -|g2f2 f1f2 g8g1 c3d1|1010|hangingPiece
1WwyH|2r1r1k1/1p2pp1p/3p2p1/q2P4/3P4/P2Q3P/5PP1/2R1R1K1 w - -|c1c8 a5e1 d3f1 e1f1 g1f1 e8c8|1156|hangingPiece
09KlA|6rk/6p1/5nQ1/2p1q2p/1p6/1P4RP/P7/2K3R1 w - -|g6h6 g7h6 g3g8 f6g8|1171|hangingPiece
0ISpP|3r4/2p5/1kP2p2/pN2p3/Pn5p/1Q2n2P/1P1q3R/1K4R1 b - -|d2h2 b3e3 d8d4 b5d4 e5d4 e3d4|1101|hangingPiece
40UPG|8/5B2/4Pkp1/3p3p/p3pP2/7P/P5PK/8 w - -|e6e7 f6f7 e7e8q f7e8|1054|hangingPiece
36hoC|6k1/3q1pp1/ppn2b1B/2Pp3Q/1P5r/P7/5RPP/5RK1 w - -|h5h4 f6h4 f2f7 d7f7 f1f7 g8f7|1169|hangingPiece
0LD6t|2k1r2r/p1p2pp1/2p5/7p/3Pn1b1/2P1qN1P/P1P3PB/R3QR1K b - -|g4f3 e1e3 e4g3 h2g3|1063|hangingPiece
1RkHG|5rk1/pp3pp1/2p5/q2rR2p/P6P/1P3QP1/2P2P2/4R1K1 w - -|e5d5 a5e1 g1g2 c6d5|1032|hangingPiece
2kdwL|r4k2/1q3B1p/6p1/p7/4Pp2/2b2P2/P4QPP/2KR4 w - -|f2c5 f8f7 c5d5 b7d5|1169|hangingPiece
2Z2Vv|3Q4/1kp3q1/p7/5p2/1b5p/1P5P/P3p1P1/R3R2K w - -|e1e2 g7a1 h1h2 b4d6 d8d6 c7d6|1176|hangingPiece
0eWET|4r1k1/pp6/2p2Pr1/6n1/3p3Q/P2q2NP/1P3R2/5R1K w - -|h4g5 g6g5 f6f7 g8f8 f7e8q f8e8|1135|hangingPiece
06yZ3|5k2/1r3p2/6p1/q4p2/P1BQ4/1P5R/1KP5/8 w - -|d4d8 a5d8 h3h8 f8e7 h8d8 e7d8|1119|hangingPiece
1rBJM|r1b2rk1/ppp2ppp/5q2/1N1PN3/1PB1nB2/8/1P3bPP/R2Q1K1R w - -|d1e2 f6f4 e5d3 e4d2|1283|hangingPiece
0Ik0B|4r1k1/1bp2p2/3p4/p1p5/3bB3/1PN3qP/PBP3Q1/3R3K b - -|e8e4 g2g3 e4g4 h1h2 g4g3 h2g3|1348|hangingPiece
2Osx7|4r2k/6p1/7p/8/7P/5PB1/1qN1n1PK/4Q3 b - -|e2g3 e1e8 h8h7 h2g3|1353|hangingPiece
2lVw2|4R3/p5pp/3p1pk1/3Q4/1prP3q/2P5/PP3P2/1K6 b - -|b4c3 d5c4 h4h1 b1c2 c3b2 c2b2|1383|hangingPiece
43NSW|r2r2k1/3R1p1p/1p2p1p1/2p3q1/p7/P4Q1P/BbP2PP1/3R2K1 b - -|d8d7 f3a8 g8g7 d1d7 g5c1 g1h2|1278|hangingPiece
1PxLI|8/8/8/PK6/1n5p/3P3k/8/8 b - -|h3g2 b5b4 g2g1 a5a6 h4h3 a6a7|1379|hangingPiece
0Yefp|8/1pRr1ppk/4p2p/p2q3P/Pb1P1Q2/4B3/1P3PP1/6K1 b - -|b4d6 c7d7 d6f4 d7d5 e6d5 e3f4|1317|hangingPiece
2eISs|5b2/2r4k/5p2/p4P1p/7P/2p5/P1RR3K/8 b - -|c3d2 c2c7 h7g8 c7d7|1200|hangingPiece
1xkDD|2kr1b1r/pppq1ppp/8/4Bb2/2P5/8/P1NnQPPP/2KR1B1R b - -|d2b3 a2b3 d7d1 e2d1 d8d1 c1d1|1248|hangingPiece
2mvn6|8/8/6kp/8/p1K3PP/2n1P3/8/8 b - -|a4a3 c4c3 a3a2 c3b2 a2a1q b2a1|1285|hangingPiece
0NK3D|r7/pp3kpQ/2b1pr1p/8/2p1B3/2PpR1Pq/PP3P1P/R5K1 b - -|a8h8 h7h8 c6e4 e3e4|1391|hangingPiece
3OFRL|rn5r/1b3pkB/p6R/1p6/5P2/1P4K1/Pn2N1P1/7R b - -|b7e4 h7e4 h8h6 h1h6 g7h6 e4a8|1304|hangingPiece
1BDYQ|1q2k2r/pp1nbpp1/2p1pn1p/2Pp1b2/3P4/1Q2PN1P/PP1N1PP1/R3KB1R w KQk -|f1a6 b7a6 b3b8 d7b8|1372|hangingPiece
0UqxM|7R/8/8/p4pp1/P1P1p3/1Pb3kP/4K3/8 w - -|c4c5 c3h8 c5c6 h8e5|1348|hangingPiece
2BpVt|2qrr1k1/p1R2ppp/1p6/nQ1B4/3P1B2/P3P1P1/1P3P1P/5bK1 w - -|c7c8 f1b5 c8d8 e8d8|1280|hangingPiece
1UZwJ|4r1k1/1p3ppp/p7/7b/1q5P/1PN3Q1/P4PP1/3R2K1 w - -|g3e5 e8e5 d1d8 b4f8|1273|hangingPiece
2IrC2|5r2/1p2q1k1/p1np1rpb/4p3/4P1b1/P1PR1N1p/BP2QPPN/3R2K1 b - -|h3g2 h2g4 f6f3 d3f3|1365|hangingPiece
2Z6lc|r5k1/2R2p1p/p3p1p1/1p1p1P2/1P1B2P1/n5bP/4R3/7K w - -|f5e6 g3c7 e6e7 a8e8|1234|hangingPiece
3wYFt|rr4k1/3qpp1p/3p2p1/2pP4/n3P3/2P1B1P1/4QPKP/RR6 w - -|a1a4 d7a4 b1b8 a8b8|1389|hangingPiece
2l73a|r5k1/pp3ppp/3qp3/1P1p4/3P4/2rNP2P/1Q1n1PP1/R4RK1 b - -|d2f1 b2c3 f1e3 f2e3|1342|hangingPiece
1kbJP|r4rk1/p1p3pp/2p5/3p2q1/3Q1b2/2P3RP/PP3PP1/1RB3K1 b - -|f4g3 c1g5 g3f2 d4f2 f8f2 g1f2|1227|hangingPiece
2pNHZ|1r4k1/5pp1/4p3/5q2/3P4/2P1B1Qp/P4P1K/1r4R1 b - -|b1g1 g3b8 g8h7 h2g1|1417|hangingPiece
3UG3z|8/1p2n1b1/p2PP1k1/4B3/4K3/8/P1n5/8 b - -|g7e5 d6e7 g6f6 e7e8q|1414|hangingPiece
0xLHu|5r1r/1p1bkq1p/p1np1N2/3pp3/8/3P4/PPP3PP/R1BQ1RK1 w - -|f6d5 f7d5 c1g5 e7e8 d1h5 f8f7|1520|hangingPiece
3Fmjf|1b6/8/P7/1Kp2pN1/2P2k1p/5P2/8/8 w - -|b5c6 f4g5 c6b7 h4h3 b7b8 h3h2|1510|hangingPiece
2ZWk9|4kb1r/1pq2pp1/5Pp1/rp1p1b2/3Q1B2/2N5/1PP2PPP/R3K2R w KQk -|c3d5 a5a1 e1e2 c7c2|1571|hangingPiece
2buXN|rn2r1k1/pp3ppp/1qpbbp2/8/2PP4/1B2BN1P/PP3PP1/R2QK2R b KQ -|e6c4 b3c4 b6b4 f3d2|1465|hangingPiece
2sYT7|6k1/1b3p1p/1qp3p1/p1R2p2/3Q1N2/1P4P1/P4P1P/6K1 w - -|c5e5 b6d4 e5e8 g8g7 f4e6 f7e6|1486|hangingPiece
2nUVB|6k1/5pp1/p6p/8/3p4/1PpN3P/P1n2PP1/6K1 b - -|c2b4 d3b4 a6a5 b4d3|1596|hangingPiece
08KDw|2r4k/6p1/3p3p/p2qpQ2/8/P1P3PK/1r3R1P/5R2 b - -|b2f2 f5c8 d5g8 c8g8 h8g8 f1f2|1440|hangingPiece
0ReVp|8/8/8/2p3p1/R7/8/p1K2k2/r7 b - -|a1c1 c2c1 a2a1q a4a1 g5g4 a1a2|1454|hangingPiece
16IFL|8/2k5/8/PK2n2p/6p1/2P4B/8/8 w - -|a5a6 g4h3 a6a7 c7b7 a7a8q b7a8|1587|hangingPiece
0sM8D|5rk1/1p4p1/p4p2/6N1/1P2pNP1/P3Q2P/2qr2P1/5RK1 w - -|e3e4 f6g5 e4c2 d2c2|1483|hangingPiece
3rYBV|3r1n2/1p3p2/p1p1b1k1/P3P1p1/1P1bN3/6B1/5PP1/3R1BK1 b - -|d4f2 e4f2 d8d1 f2d1|1531|hangingPiece
1CIHK|8/8/5P2/1P2p2b/4P3/P3K1p1/7k/7B w - -|b5b6 h2h1 e3d3 g3g2 b6b7 g2g1q|1483|hangingPiece
1LIpu|r5k1/2pqbppp/2n2n2/1B1pp3/1P2P1b1/2PPBN2/3N1PPP/3Q1RK1 w - -|f3e5 c6e5 b5d7 g4d1|1550|hangingPiece
0RWWG|r1bq1rk1/ppp2ppp/2nb4/4p3/3PB2P/5N2/PPP2PP1/R1BQK2R w KQ -|e4h7 g8h7 f3g5 h7g8|1457|hangingPiece
1DIAj|2K5/2P1k3/8/8/8/8/pr6/R7 w - -|a1a2 b2a2 c8b7 a2b2 b7c6 b2c2|1476|hangingPiece
3kpoS|r2qk2r/1p3ppp/p1n2b2/2PpNp2/1P3P2/2N5/P1P2PPP/1R1QK2R w Kkq -|e5c6 f6c3 e1f1 b7c6|1537|hangingPiece
0Tqz9|r5k1/5p2/b5pp/2pQb3/1p2pN2/q1P1P3/5PPP/3NR1K1 b - -|e5f4 d5a8 g8g7 e3f4|1546|hangingPiece
2my9B|1rb2rk1/p1N2p2/2n1pqpp/2pp4/8/3P1NP1/P1P1QPBP/RR4K1 w - -|b1b8 f6a1 g2f1 c6b8|1582|hangingPiece
3KNfJ|8/5R2/2p3np/1b3k1P/5r2/1P4K1/P7/8 b - -|f5e4 h5g6 f4f5 f7f5 e4f5 g6g7|1544|hangingPiece
0THBB|b7/n4ppk/7p/1Bb1pPq1/P1N1n3/4B2P/1P2Q1P1/2R3K1 w - -|e3c5 g5c1 e2f1 c1f1|1731|hangingPiece
14RTI|5rk1/p3R1pp/Q1p1p3/P1P1P3/6P1/3bB2P/8/3q1BK1 w - -|e7g7 g8g7 a6d3 d1d3 f1d3 f8f3|1674|hangingPiece
1nkQI|8/pRP5/k7/1p1Bp3/1P1bP3/2r5/4K3/8 w - -|d5e6 a6b7 c7c8q c3c8|1734|hangingPiece
2h3C1|r1r3k1/5p2/pN4pp/q3b3/2b1P3/2p4P/2B2PP1/1R1QR1K1 b - -|c8d8 b6c4 d8d1 c4a5|1617|hangingPiece
0RlUH|3R4/2p2ppk/1pP2rb1/pB5p/P3n3/4QNqP/2P3P1/2B3K1 w - -|e3e4 g6e4 f3g5 h7g6 g5e4 g3e1|1658|hangingPiece
0yp2T|r3k3/pp3pp1/2n1p3/3p1r2/3P2K1/2P1P1bP/PP1NQ1Pq/R6R b q -|f5g5 g4g5 g3f4 e3f4 h2g3 e2g4|1620|hangingPiece
1JBSj|6rk/2PR2p1/1p1P3p/1n6/p7/5P1P/6P1/6K1 b - -|b5c7 d6c7 a4a3 d7d8 a3a2 d8g8|1659|hangingPiece
1pniD|6k1/2p1b3/8/3PPP2/1p2N1r1/5KB1/8/8 b - -|g4e4 f3e4 b4b3 e4d3 b3b2 d3c2|1640|hangingPiece
05kdD|8/P7/8/8/8/5p1k/1KP3pp/7Q w - -|h1g2 h3g2 a7a8q h2h1q|1776|hangingPiece
1L2qD|2r5/1p2k1p1/p2bp2p/1n1p3P/1P1P4/P1nK1N2/1B3PP1/2R5 b - -|b5a3 b2a3 c8c7 c1c3 c7c3 d3c3|1711|hangingPiece
3SA2w|8/8/2p5/p1Pk4/PR6/6K1/6p1/8 w - -|g3g2 a5b4 a4a5 d5c5 a5a6 c5b6|1727|hangingPiece
2eSR9|3r2k1/6bp/p2Ppp2/1p1bN1B1/8/8/PP3PPP/2R3K1 w - -|d6d7 f6g5 c1c8 g7f6 e5g4 f6e7|1720|hangingPiece
2dg3p|3r1r2/4R3/1kp5/p3p3/1p2n3/3Nb1P1/PPP1N2P/K2R4 b - -|d8d3 c2d3 e4f2 d1f1|1634|hangingPiece
1hO9o|r1r3k1/3b2p1/p1q4p/3R1p2/3P4/2PQ4/P1B2P1P/R5K1 w - -|d3g3 c6d5 c2b3 c8c4|1731|hangingPiece
3cABw|2r3k1/Rb1r1n1p/1p2pp2/3p4/1PP2P2/2N2BP1/7P/3R2K1 w - -|c4d5 c8c3 d5e6 d7d1 f3d1 f7d6|1746|hangingPiece
0qGLF|1kbr3r/ppp1n3/5q1b/5p1p/2BP3N/1QP2RBP/PP3KP1/7R w - -|g3e5 f6h4 g2g3 h4g5|1795|hangingPiece
3U2bm|8/8/3pk2P/p1p1brBK/PpP2N2/1P2R3/6r1/8 b - -|e6f7 f4g2 e5f6 e3g3|1744|hangingPiece
0X2NS|2r1r2k/p5p1/1p1Q1bq1/1R3N1p/2p1P2P/P5P1/4PPK1/5R2 w - -|e4e5 g6f5 e5f6 f5b5|1668|hangingPiece
3zeDF|r1bq1rk1/pp3pp1/5b1p/3B4/3Q4/6P1/PPP2P1P/R1BR2K1 w - -|d5f7 g8f7 d4c4 c8e6 d1d8 e6c4|1757|hangingPiece
2qQDj|r1b1kbnr/1p3ppp/pqn1p3/1B1pN3/8/P1N5/1PPP1PPP/R1BQK2R w KQkq -|c3d5 e6d5 b5c6 b7c6|1662|hangingPiece
0OmFe|8/5Bp1/6p1/1pk1b3/p3KpP1/P1P4P/1P6/8 b - -|g6g5 e4e5 f4f3 f7d5 f3f2 d5g2|1689|hangingPiece
20E67|7k/5p1p/ppp5/4P3/P1n2P1P/6P1/2B4K/8 w - -|h2g2 c4e3 g2f3 e3c2|583|fork
3kbNn|q5k1/4Bp1p/p5p1/1p6/8/1P5P/1b3PP1/3R1RK1 b - -|b2c3 d1d8 a8d8 e7d8|590|fork
01o70|8/8/q7/P7/1K6/1N6/4k3/8 b - -|e2d3 b3c5 d3d4 c5a6|582|fork
20dSv|8/pp6/3bk1p1/8/1PpR1PnP/P1P3P1/6K1/8 w - -|d4c4 g4e3 g2f3 e3c4|589|fork
2Vxxk|1k6/p4b2/1p4p1/1N3p2/8/P7/1P4P1/6K1 b - -|b8b7 b5d6 b7c6 d6f7|588|fork
2ZPxG|2b5/5p2/2p1k1p1/3pP1P1/NK1P4/8/8/8 b - -|c8a6 a4c5 e6f5 c5a6|592|fork
3xIme|4k3/6Q1/4b3/p2p4/1p1P3n/P7/1P6/6K1 w - -|g7e5 h4f3 g1f1 f3e5|576|fork
3LsXK|6k1/5pp1/4p2p/2bpN3/5PP1/3K1P1P/8/8 b - -|g8f8 e5d7 f8e7 d7c5|592|fork
116H6|2R5/p4pp1/8/3P1kP1/1P6/P1p3n1/8/6K1 w - -|c8c3 g3e2 g1f2 e2c3|575|fork
1a5Uz|2r3k1/5ppp/pp6/3N4/1P1P2P1/P7/3r1P1P/5RK1 b - -|b6b5 d5e7 g8f8 e7c8|580|fork
3BboP|8/p2r1k2/4p1p1/2Q4p/3K4/8/P5P1/8 w - -|d4e5 d7d5 c5d5 e6d5|599|fork
02u0t|8/8/1p1r4/p1p2k2/P1P5/1PP4P/4KN2/8 b - -|f5g5 f2e4 g5f4 e4d6|490|fork
14jRS|3n4/3p1k1p/3P1P2/1K2B2P/1p6/8/8/8 w - -|b5b4 d8c6 b4c5 c6e5|535|fork
1Uib6|r5k1/5pp1/7p/1PRp4/2n2P2/p1P3PN/P5KP/8 w - -|c5d5 c4e3 g2h1 e3d5|574|fork
0E0md|3r4/5pkp/6p1/1pNPp3/2n5/2P3P1/5P1P/3R2K1 b - -|f7f5 c5e6 g7f6 e6d8|570|fork
1lzlj|6k1/p2r4/6p1/2p3p1/2P1N1P1/1P2p2K/P4r1P/7R b - -|f2a2 e4f6 g8f7 f6d7|575|fork
39a7z|3r4/5p2/2kp3p/1p1Np2P/1P2P3/3PK3/8/8 b - -|d8g8 d5e7 c6d7 e7g8|567|fork
0LC8t|3kr3/pp4pp/2n1p3/8/2B5/8/PP2KPPP/2R5 w - -|c4b5 c6d4 e2e3 d4b5|584|fork
2BEbe|8/8/1p6/p3n2R/3k4/6P1/1P6/6K1 w - -|h5h2 e5f3 g1f1 f3h2|541|fork
00OPi|5k2/5p1p/1p1P2p1/1B6/5P2/1P3KP1/n6P/8 w - -|f3e4 a2c3 e4d4 c3b5|571|fork
21Iz4|8/5pkp/2p5/3b4/r7/3PN2P/6P1/6RK b - -|a4d4 e3f5 g7f6 f5d4|589|fork
1AR2g|8/8/7K/5q2/1P2k3/P5P1/4N3/8 b - -|e4f3 e2d4 f3g4 d4f5|701|fork
377Z7|6k1/4b1pp/8/R7/5n2/5P2/1P5P/5K2 b - -|g8f7 a5f5 f7e6 f5f4|713|fork
2mra7|8/8/4p2p/3p1p1k/2pP1P1P/2Bn3K/1P6/4R3 w - -|e1e6 d3f4 h3g3 f4e6|781|fork
3BTOH|r5r1/pp3Npk/2p1pn2/8/4q1P1/2B4P/PPPK1P2/R5R1 b - -|f6d5 f7g5 h7g6 g5e4|798|fork
1CJ5K|r1bq4/1p1kbp2/p1p1p2Q/3pP3/4P3/2N5/PPP2P2/R3KB2 w Q -|e1c1 e7g5 h6g5 d8g5|761|fork
2ftjh|8/3k4/3p4/1K1P2p1/5b2/8/8/6R1 w - -|b5b6 f4e3 b6b5 e3g1|736|fork
0TCrY|8/p7/8/P2p1p1p/kPp1b2K/2P4P/8/3R4 w - -|h4h5 e4f3 h5h4 f3d1|735|fork
209ey|1k1r2nr/pp1q1ppp/4p3/3Pn3/7P/2R1BP1B/PP3P2/3QK2R w K -|d1d4 e5f3 e1e2 f3d4|780|fork
2nOIQ|5b1k/2R3p1/1p5p/p7/1P6/P1P5/7n/7K w - -|h1h2 f8d6 h2g2 d6c7|750|fork
3M7ko|1k2rb1r/1p3ppb/pN5p/P3P3/2PR1Np1/8/1P5P/5RK1 b - -|f8c5 b6d7 b8a7 d7c5|782|fork
2zw6V|2b5/5N1n/8/1kP2p2/3K1Np1/6P1/8/8 b - -|h7f6 f7d6 b5c6 d6c8|799|fork
12lnh|8/4k3/1R4K1/1p6/3p4/3P4/1Pb5/8 w - -|b6b5 c2d3 g6g5 d3b5|749|fork
0RF7J|4r1k1/1p4p1/pp6/3P4/PP2N1Np/2PQ1P1P/1q4K1/8 w - -|d3d2 b2d2 e4d2 e8e2 g2f1 e2d2|759|fork
3WV3r|8/2k3b1/2p4p/1pN1ppp1/8/6P1/PPP2PP1/3K4 b - -|e5e4 c5e6 c7d6 e6g7|779|fork
3TjlO|rn1qkb1r/ppp2p2/8/3P3p/3PNp2/4P3/PP3PPP/R2QK2R b KQkq -|d8d5 e4f6 e8d8 f6d5|727|fork
42eQu|8/5pk1/3p4/6PK/7P/3B1n2/8/8 w - -|h5g4 f3e5 g4g3 e5d3|756|fork
2KhF0|8/p1kn4/2p2Kp1/2P5/8/3B2P1/P7/8 w - -|f6g6 d7e5 g6f5 e5d3|732|fork
2lzDV|3r3k/ppp3pp/6P1/2P3N1/2r5/4P3/P5P1/1K5R b - -|h7h6 g5f7 h8g8 f7d8|796|fork
1l3Ct|2r2k2/p4pb1/1p2p3/2n1P3/5n1Q/1P3B2/P7/4K2R w K -|h4f4 c5d3 e1d2 d3f4|740|fork
1Ph7w|8/p5pk/4N2p/8/P7/6rP/5KP1/8 b - -|g3g6 e6f8 h7g8 f8g6|702|fork
11SYo|8/p4pk1/6p1/2pp1N2/8/6B1/PqP3PP/4R2K b - -|g6f5 g3e5 b2e5 e1e5|735|fork
2M9AE|1q2r2k/6pp/1r3p2/1PN5/3P4/1Q5P/5PP1/1R4K1 b - -|h7h6 c5d7 b6b5 d7b8 b5b3 b1b3|920|fork
1s17W|4r3/p6p/1pkn2p1/2p5/6B1/2PR1P2/P4K1P/8 b - -|d6c4 g4d7 c6c7 d7e8|897|fork
1ETZU|5q1k/7p/2bRBp2/r4P2/p3p1R1/8/PPP3PP/6K1 b - -|a5a8 g4g8 f8g8 e6g8 h8g8 d6c6|969|fork
2EpBl|r7/ppk2p2/4bB2/3p4/3P1p2/2PP2r1/P1K5/4RR2 b - -|f4f3 f6e5 c7c6 e5g3|998|fork
3l1wr|6k1/5p1p/4p1p1/4P3/2RP1P2/5N2/1n3KPP/1r6 w - -|c4c3 b2d1 f2e2 d1c3|953|fork
0ZnJr|r2q3r/pp3pk1/2p2p1p/3Pp3/2B5/2NP1P1b/PPP2Q1P/R6K b - -|h8g8 f2g3 g7f8 g3h3|972|fork
1UnbO|8/8/8/4ppk1/3n4/1pK3P1/8/4Q3 w - -|c3b4 d4c2 b4b3 c2e1|823|fork
1RQWo|8/4b3/6k1/5p2/3BnPp1/6Pp/7P/3R1K2 w - -|d1b1 e4d2 f1e2 d2b1|809|fork
2ik5Y|1r6/p4kpp/2N1pp2/3n3P/5P2/8/6P1/4R1K1 b - -|b8b7 c6d8 f7e7 d8b7|902|fork
1a45t|2r2b2/R6p/5kp1/8/B3PP2/2n5/PBp3PP/6K1 w - -|a4c2 f8c5 g1f1 c5a7|936|fork
1dwHq|8/5r2/2k5/1R1p2P1/4nP2/P3P3/4K3/8 w - -|b5b1 e4c3 e2d3 c3b1|815|fork
0Rk6K|8/pp6/2p3Q1/3pb3/2k3KP/P1P3P1/8/1N3q2 b - -|e5g3 b1d2 c4c3 d2f1|969|fork
1YqTS|8/1Q6/P3bpk1/4p1p1/KP6/2b5/7P/3r4 b - -|e6c4 b7e4 g6g7 e4c4|975|fork
0IQWZ|k6r/p2qr2p/1Q2bpp1/3p1p2/N2P3P/8/PPP1R1P1/2K1R3 b - -|a7b6 a4b6 a8b7 b6d7 e7d7 e2e6|852|fork
2OoIZ|8/p1p4p/1p5N/2b5/2kpR3/P7/1PK2r2/4R3 w - -|e1e2 f2e2 e4e2 d4d3 c2d1 d3e2|870|fork
3twhI|3r2k1/ppq1brpp/3pp3/2p1P3/4Nn2/1P4Q1/PBP2PPP/3R1RK1 w - -|e5d6 f4e2 g1h1 e2g3|925|fork
3n1RI|2r1k2r/1pq2ppp/pR2p1n1/n1PpP3/3P2P1/P2Q1N1P/3BKP2/7R w k -|d2a5 g6f4 e2e3 f4d3|829|fork
2ODq0|r4r2/p2pppkp/2pq2p1/4n3/4P3/1RNB2P1/P1PQ1P1P/4R1K1 w - -|b3b1 e5f3 g1g2 f3d2|830|fork
1QDw9|8/1Rb3kp/3N2p1/5pn1/8/7P/P4PPK/4r3 b - -|e1c1 b7c7 c1c7 d6e8 g7f7 e8c7|981|fork
1g50p|8/7Q/1knR2p1/1q6/1pp1P3/8/PPP3PP/6K1 w - -|h7g7 b5c5 g7d4 c5d4 d6d4 c6d4|961|fork
3pF7e|2r5/8/p2k1n1p/6p1/3p1p2/1B3P2/PP6/1K1R4 b - -|d6e5 d1e1 e5d6 e1e6 d6c5 e6f6|960|fork
134eC|2r1r1k1/p4q1p/bp4pP/3R4/P1n3N1/4N3/4QPP1/2R3K1 b - -|f7d5 g4f6 g8f7 f6d5|1169|fork
07CmO|3q1rk1/pp2bppp/2rp1n2/1N2n3/2P2B2/1P3PP1/P5BP/R2Q1RK1 w - -|b5a7 d8b6 g1h1 b6a7|1094|fork
1yOk1|r1bqk2r/pp1n1ppp/4p3/2Pp4/1b2n3/1PNQPN2/PBP2PPP/R3KB1R b KQkq -|d7c5 d3b5 c8d7 b5b4|1048|fork
1F3ad|3k4/1p6/6p1/1R3b1p/2P2B1P/2K2P2/8/5r2 w - -|b5b7 f1f3 c3b4 f3f4|1143|fork
2Jq3S|3k4/R6p/2p1R3/3n4/5p2/6P1/Pr3P1P/6K1 w - -|g3f4 b2b1 g1g2 d5f4 g2g3 f4e6|1178|fork
12Kol|B1bq1rk1/p3np1p/1p2p1p1/2ppb3/3n4/2NPB1P1/PPPQNP1P/R4RK1 w - -|e3h6 d4f3 g1g2 f3d2|1003|fork
0HcMp|r7/4pk2/p2p4/2p1bQ2/2P4r/N3P2p/PP4P1/6K1 b - -|e5f6 f5d5 f7g7 d5a8|1180|fork
1Gu6C|8/6k1/4R1p1/r3p2p/1N2P3/1nPK1P1P/1P4P1/8 w - -|b4d5 b3c5 d3c4 c5e6|1109|fork
1lWoW|rn1qkbnr/pp2p1pp/2p5/5p2/3PB3/8/PPP2PPP/R1BQK1NR w KQkq -|e4f5 d8a5 c1d2 a5f5|1103|fork
1nhd9|1r1k3r/2p2q1p/1bR5/p2pPbP1/P2P1PQR/1NP1B3/1P6/3K4 w - -|g4h5 f7h5 h4h5 f5g4 d1e1 g4h5|1190|fork
1bKUC|r1bqk1nr/pppn1pbp/3p2p1/4p3/2PPP3/2N1B3/PP3PPP/R2QKBNR w KQkq -|f1d3 e5d4 e3d4 g7d4|1110|fork
0Hamc|1k1r3r/pp1qn1p1/3p1p1p/8/2QP4/2P3P1/PP1N2PP/R3R1K1 w - -|d2e4 d6d5 c4f1 d5e4|1138|fork
2ByqZ|rn6/p4ppp/kp6/1N6/2q5/4R3/P5PP/1R1K4 b - -|b8d7 e3a3 a6b7 b5d6 b7c7 d6c4|1180|fork
0mgwt|7Q/1p2kpp1/p3b3/3p4/1P6/5NP1/6BP/q1r3BK b - -|e6g4 h8h4 a1f6 h4g4|1161|fork
0MoZQ|2kr4/2p3pp/p7/2R1p3/3nPp2/2N2P2/PP3P1P/6K1 w - -|c5e5 d4f3 g1g2 f3e5|1150|fork
26ZFL|r4r1k/ppp1qPpb/7p/4P1nP/2BQ2P1/2B5/PP3P2/R3R1K1 w - -|e5e6 g5f3 g1g2 f3d4|1010|fork
2DTJV|2r1k2r/1b1p1p1B/p3pp2/1p2q3/8/2P1P3/PP1Q1PPP/1K1RR3 b k -|h8h7 d2d7 e8f8 d7b7|1165|fork
3lH8U|rn1qk1r1/1p3p2/p1p1p3/3pPnBQ/3P3p/2NB3P/PPP2P2/R4RK1 w q -|d3f5 g8g5 h5g5 d8g5|1178|fork
0FETs|2b5/4k3/4p1p1/3p1rNp/1p1K1P1P/1P1NR1P1/8/3r4 b - -|c8a6 e3e6 e7f8 e6a6|1191|fork
3neTR|8/3PR3/p4p2/q4k1p/3P2pP/6B1/P2KN3/8 w - -|d2d3 a5a3 e2c3 a3e7 d7d8q e7d8|1081|fork
0rP3r|r2qkb1r/3n1ppp/4pn2/1Bp1Nb2/3P1B2/4P3/PP3PPP/R2QK2R w KQkq -|d4c5 d8a5 d1d2 a5b5|1180|fork
3uoHZ|7k/5Qp1/5b1p/pN2r3/Pn2q3/6P1/6PP/6RK b - -|e5e8 b5d6 e4e6 f7e8 e6e8 d6e8|1351|fork
0bg6I|3R4/3k2P1/1p2p3/p1p3K1/8/8/8/r7 b - -|d7d8 g7g8q d8d7 g8g7 d7c6 g7a1|1216|fork
1kWp8|r1bqk1nr/pp3ppp/4p3/3p4/1b1PP3/5P2/PP1N2PP/R1BQKB1R b KQkq -|d5e4 d1a4 c8d7 a4b4|1289|fork
0tMv4|6k1/5pbp/8/p1RN4/1pp1PP2/4r3/PPK5/8 b - -|e3e4 c5c8 g7f8 d5f6 g8g7 f6e4|1237|fork
2RVn3|6k1/p1p4p/1p3np1/4b1q1/4Pp2/2P4P/PP3BP1/3Q2KN b - -|f6e4 d1d5 g8g7 d5e4|1290|fork
0pwjJ|r4r2/pQ5k/2nbqn2/2p1p1Bb/2PpP1N1/3P3P/PP3PB1/R3K1R1 b Q -|e6d7 g4f6 f8f6 b7d7|1243|fork
41f5X|4Q3/k1p5/1P6/6p1/1P3p1p/7P/5rPK/3r4 b - -|c7b6 e8a4 a7b8 a4d1|1270|fork
3RhzO|3r2k1/5p2/3qp1pp/8/R2PQ3/6PP/5PK1/8 w - -|e4e3 d6c6 d4d5 c6a4|1286|fork
18eKg|r3k2r/7p/p1bR1p2/8/8/Q1P1B3/P2K1P2/6q1 b kq -|a8d8 d6d8 e8d8 a3d6 d8c8 d6c6|1397|fork
3gPNM|8/p1r2np1/1p1Np1k1/1P6/6R1/4P1K1/P7/8 b - -|g6f6 d6e8 f6e7 e8c7|1283|fork
3aX7P|r4rk1/pp2qppp/8/2p5/3np3/3P2PP/PPPQ1PB1/R4RK1 w - -|g2e4 e7e4 d3e4 d4f3 g1g2 f3d2|1278|fork
0yPKd|r2r1bk1/p1R2ppp/4p3/3pP3/5P2/P7/1P3BPP/5RK1 w - -|f2a7 a8a7 c7a7 f8c5 g1h1 c5a7|1249|fork
0ynQC|5bk1/2q3pp/3p1pP1/p2Pr2P/Pp6/4BQ2/1PP2R2/1K6 w - -|e3d4 e5e1 b1a2 c7c4 f3b3 c4d4|1256|fork
0ZZYq|N4k1r/pp2bppp/2n5/4P3/2Q3n1/5Nq1/PPP1K1P1/3R1B1R w - -|d1d7 g3f2 e2d1 g4e3 d1c1 e3c4|1344|fork
3xdEO|8/p4p2/3r1pkp/1p1PrNp1/1Pp3P1/Pn3R1P/5P1K/3R4 b - -|d6d5 d1d5 e5d5 f5e7 g6g7 e7d5|1351|fork
2wPRq|2kr3r/ppp1b1pp/2np2q1/8/2BPb3/2N5/PPP2PPP/R2QR1K1 w - -|c3e4 d6d5 c4d3 d5e4|1267|fork
2x9CR|b1r5/B3k1pp/5p2/1P2pB2/Pn6/2p5/5PPP/3R2K1 b - -|c8d8 a7c5 e7e8 d1d8 e8d8 c5b4|1393|fork
03r8Y|8/p1p3rk/1p2p2p/4Q3/5P2/2P2b1K/P1P5/8 w - -|e5e6 f3g4 e6g4 g7g4 h3g4 h7g6|1334|fork
0JUXG|8/6p1/ppn2p2/2k1pP1r/8/P7/2PN1P1P/3R2K1 b - -|h5f5 d2e4 c5c4 e4d6 c4c3 d6f5|1278|fork
3jPxq|5r1r/2p5/p1k4p/PpPn1Np1/1P6/2P1P3/3K2P1/3R1R2 w - -|d2c2 f8f5 f1f5 d5e3 c2c1 e3f5|1311|fork
3VzbE|5r2/8/2p5/p1kp4/4pNB1/2P3K1/PP6/8 b - -|c5c4 g4e2 c4c5 f4e6 c5d6 e6f8|1221|fork
0Jalw|8/ppq1r1k1/2nR2pp/3Q1p2/2B5/1Pp3P1/P4P1P/6K1 b - -|e7e1 g1g2 e1e8 d6d7 c7d7 d5d7|1458|fork
18V9o|2rq4/p2n1rpk/1p3n1p/5P2/3P4/2P1PNQ1/PP3P1P/2K3R1 b - -|f6g8 g3g6 h7h8 g6f7|1412|fork
43SIS|r2n4/pp2r1kp/3N4/2P2p2/3p4/1R3BP1/4PP1P/5K2 b - -|e7c7 d6e8 g7f8 e8c7|1489|fork
0gFpU|r2r4/7k/p3Q2p/q5p1/4N1Pn/1P6/2P2P1P/5R1K b - -|a5d5 e6d5 d8d5 e4f6 h7g7 f6d5|1428|fork
2WlBZ|2N3k1/p5p1/7p/3bq3/2p5/P6P/1P1Q2P1/7K b - -|e5e4 d2d5 e4d5 c8e7 g8f7 e7d5|1413|fork
2t4Ji|r4b1k/2p1n2p/b3Q1p1/3pP1N1/p2P4/2q3N1/P1B3PP/1R4K1 w - -|e6f7 c3e3 g1h1 e3g5|1449|fork
2K2UU|6k1/pQ3pp1/6p1/4q3/3r2PP/8/PP6/1KR5 b - -|d4g4 b7c8 g8h7 c8g4|1427|fork
2SM37|r1b2rk1/2p2p1p/2p3p1/q3PP2/1n1BQ1P1/pP1B4/P1P4P/2KR3R w - -|f5g6 b4a2 c1b1 a2c3 b1a1 c3e4|1499|fork
2inX9|8/1N1nkp1p/2N2np1/8/R3p3/6P1/1P2rPKP/8 b - -|e7e6 c6d4 e6e5 d4e2|1457|fork
0qVFY|5r2/8/8/1p6/p2kp3/P7/1PK2P1R/8 w - -|c2d2 f8f2 h2f2 e4e3 d2e1 e3f2|1480|fork
1Jyuy|3q1k1r/ppN2ppp/8/1B1p1b2/8/2Q5/PPn2PPP/3K3R b - -|d5d4 c3c5 d8e7 c5f5|1453|fork
3e7gJ|7b/8/6p1/p2B1pkp/1p6/1P2K1PP/P4P2/8 b - -|h8e5 f2f4 e5f4 g3f4|1424|fork
0HAuV|2r2kr1/p3np1p/5q2/1B1p1n2/4Q3/P1P2PP1/1P5P/R1B2RK1 w - -|e4f4 f6b6 f1f2 b6b5|1597|fork
1ZtDm|7r/p7/1p6/2p2p2/2k2N2/1P3P2/P1PK4/8 b - -|c4d4 c2c3 d4e5 f4g6 e5e6 g6h8|1467|fork
3cvFM|6r1/5p1p/1k6/4Nn2/1Pp4q/8/1P2Q1PP/R4K2 w - -|e5c4 h4c4 e2c4 f5e3 f1f2 e3c4|1557|fork
3EqqG|8/p7/6k1/8/3P4/1q2P2P/5PP1/R5K1 w - -|a1a7 b3b1 g1h2 b1b8 g2g3 b8a7|1404|fork
1qRhM|3r2k1/pp2Rpp1/1n5p/2Q5/4Nq2/5P1P/PPP1K1P1/8 w - -|c5e3 f4e3 e2e3 b6d5 e3e2 d5e7|1528|fork
31Rbg|5r1k/3n1n1p/2p1r1q1/p2p2p1/Pp6/1B3NN1/KPPQ2P1/7R b - -|d7c5 d2d4 g6f6 d4c5|1531|fork
2zPob|8/2r5/1R4n1/2Np1k2/P2P4/5pPP/4pP2/3bK3 b - -|g6e7 g3g4 f5f4 c5e6 f4e4 e6c7|1493|fork
1xdnL|1r6/p3k1p1/3p4/p1pPq3/K1P3Q1/2P5/2B5/8 b - -|e5c3 g4e6 e7f8 e6d6 f8g8 d6b8|1471|fork
32d44|1r3q2/pp1b3k/3p2pp/2pNp3/2PnP1P1/3P3P/PP1Q2BK/R7 w - -|a1f1 f8f1 g2f1 d4f3 h2g2 f3d2|1461|fork
0qkVG|r1b1k2r/pp2qpb1/4p2p/4P1p1/8/1QN3P1/PP2B1PP/R4RK1 b kq -|g7e5 b3b5 c8d7 b5e5|1682|fork
1ig4G|3r3k/p1p2Qp1/1p1q4/8/5N1P/2P5/PP3PPK/8 b - -|d8f8 f7f8 d6f8 f4g6 h8g8 g6f8|1613|fork
1Qfbs|r7/ppp1k1pp/2n5/3Qp3/6P1/2N1q1P1/PPP1Br2/3RK3 b - -|a8d8 d5d8 c6d8 c3d5 e7e8 d5e3|1714|fork
0SHnp|8/1pp1R1k1/1p6/6p1/3p1n2/P2P1N1q/1PP5/4R1K1 b - -|g7h6 e7h7 h6h7 f3g5 h7g6 g5h3|1602|fork
345Vq|4r3/pbpr3k/5p1p/2p2PbN/4P1R1/3P4/PP4B1/K3R3 b - -|d7d3 g4g5 f6g5 h5f6 h7g7 f6e8|1611|fork
0NUfg|8/7p/p2p1k2/4nP2/2P1BR2/1P1p3r/P7/4K3 w - -|f4f2 h3e3 e1d2 e3e4|1639|fork
2gOb0|r1b2rk1/bppp1p1p/p1n1qBn1/4P2P/8/3BPN2/PPP2PP1/R2QK2R b KQ -|g6e5 d3h7 g8h7 f3g5 h7g8 g5e6|1733|fork
2BXGD|4q2k/3R2p1/2p4p/8/1P6/P2Q1nP1/5P2/6K1 w - -|g1h1 e8h5 h1g2 f3e1 g2g1 e1d3|1710|fork
0j8sa|r2qkb1r/ppp3p1/4bn1p/4pp2/1PP5/2N1P3/PB2BPPP/R2QK2R b KQkq -|f8b4 d1a4 c7c6 a4b4|1672|fork
1a98x|2kr3r/2pq1nbp/p1n5/1p1Nppp1/3P1pbP/PBQ2N2/1PPB2P1/2KR3R b - -|e5d4 c3c6 d7c6 d5e7 c8d7 e7c6|1645|fork
3q4e4|5r1k/p5p1/8/3B2Pp/1PP4P/2P1Q1n1/Pq1K4/2R5 w - -|c1c2 g3f1 d2d3 b2c2 d3c2 f1e3|1650|fork
0PbuS|r1bqkb1r/1pp4p/p3pn2/3NQ1p1/3P4/6P1/PPP2PBP/R3K2R b KQkq -|f8g7 d5c7 e8f7 c7a8|1660|fork
1NnHT|r1bqr1k1/ppp2pb1/2n2nQ1/3N4/2B5/5N2/PPP2PPP/R3R1K1 b - -|f7g6 d5f6 g8h8 e1e8 d8e8 f6e8|1650|fork
0CbLE|R7/5pk1/2n4p/p7/Pb5P/2p3P1/2K1BP2/8 w - -|a8a6 c6d4 c2d3 c3c2|1636|fork
3mLLd|8/4npk1/p2N2p1/2P1Pn2/3P3p/R1PK1q2/2Q4P/8 w - -|d3c4 f5e3 c4b3 e3c2|1627|fork
37igp|3q1r2/2r3kp/p5p1/1p1b1p2/3Pp1N1/1PP4R/P2B2QP/5RK1 b - -|f5g4 d2h6 g7g8 f1f8 d8f8 h6f8|1636|fork
0tHpV|2r1r3/1p1b1pkp/pq1p1np1/4p1Q1/P1n1P3/1BN2N1P/1PP2PP1/4RRK1 b - -|c4b2 g5f6 g7f6 c3d5 f6g7 d5b6|1701|fork
2kTe7|q4rk1/3bppbp/5np1/1pp1p3/2B1P3/2NP1Q1P/1PP2PP1/2B1R1K1 w - -|c3b5 d7b5 c4b5 a8a5 f3e2 a5b5|1637|fork
2xAvV|r2qk2r/3nppbp/2N3p1/pQpn4/8/2N5/PP3PPP/R1B2RK1 b kq -|d8b6 c3d5 b6b5 d5c7 e8f8 c7b5|1684|fork
0tCfa|8/p2R4/q3r1k1/4Bp1p/3p1P2/7P/6P1/2R4K b - -|e6c6 c1c6 a6c6 d7d6 c6d6 e5d6|1650|fork
2vFFn|r4r2/2q1p1kp/3pb1p1/p3n1N1/1p1RP1P1/1P2QP2/PKP1B3/7R b - -|e6g8 h1h7 g8h7 g5e6 g7h8 e6c7|1615|fork
3Zsdz|7r/3Rbkpp/p1B2p2/8/3p4/6P1/PP4PP/6K1 w - -|d7d4 e7c5 g1f1 c5d4|594|pin
42ZfI|8/pp5k/8/2p1p1Rq/3p3r/2PP3P/PP4QK/8 b - -|h4h3 g2h3 h5h3 h2h3|511|pin
3BfX0|2r4k/5p1p/5p2/3p4/p4P1N/P3P1P1/3p3P/1R4K1 w - -|b1d1 c8c1 g1f1 c1d1|546|pin
0iEPY|2q4k/p5p1/5b1p/1Rp1p3/5p2/2PP1P2/P5K1/1R6 b - -|c8d8 b5b8 h8h7 b8d8|454|pin
34rRo|7b/3k1p1P/p7/1p3p2/2pq4/3p1PP1/P2R2K1/3R4 b - -|c4c3 d2d3 d4d3 d1d3|562|pin
3FEXP|1rq3k1/4br2/2p1p1pp/2NnPp2/3P1P2/4B1PP/1R1Q3K/1R6 b - -|e7c5 b2b8 c8b8 b1b8|677|pin
0CaOX|8/8/3pp1p1/8/1k4KP/1p3P2/1Qr5/8 w - -|b2d4 c2c4 d4c4 b4c4|760|pin
1FQ5a|8/p4rk1/b1p1Rnp1/3p2Qp/1p1P4/5P2/2P2KPP/8 w - -|e6c6 f6e4 f2e3 e4g5|790|pin
3yDPh|3r2k1/p2Pnp1p/1p6/3B1p2/3P1p2/P5P1/1P3P1P/2R3K1 b - -|e7d5 c1c8 g8f8 c8d8|764|pin
1I94t|8/8/8/1p2p1k1/4P3/5PP1/rp6/1R3K2 w - -|f1e1 a2a1 e1d2 a1b1|652|pin
11LnF|8/8/2p5/2Pp4/3B3p/2P2RqP/6P1/3k2K1 b - -|g3e1 f3f1 e1f1 g1f1|765|pin
2QRLz|2r3k1/pp3ppp/8/8/8/N6P/PP1p2P1/2rR1R1K w - -|h1g1 c1d1 f1d1 c8c1 g1f1 c1d1|749|pin
0xLcM|8/8/8/p1p5/b4RK1/PkP5/8/8 w - -|f4f5 a4d7 g4f4 d7f5|758|pin
2mUFc|r7/pp3pbk/2p1b1Pp/8/8/P2PPN2/1P3PP1/2K4R b - -|f7g6 f3g5 h7g8 g5e6|792|pin
0d4en|2kr3r/pp3pp1/1q2P2p/3pn3/2p3P1/2P1P3/PPBK2P1/1R1Q3R b - -|b6e6 c2f5 c8b8 f5e6|773|pin
2MdDl|2kr3r/ppp3pp/2n1q3/4pp2/4P3/3P1B2/PPP3PP/R2Q1RK1 b - -|f5f4 f3g4 e6g4 d1g4|793|pin
1doNR|rnbq1rk1/1p2bppp/p2p4/8/4Pp2/1NN1Q3/PPP3PP/2KR1B1R w - -|e3f4 e7g5 f4g5 d8g5|799|pin
3wrRf|r2qk1nr/2pn1ppp/3b4/pB1Pp3/P3P3/2Q3N1/5PPP/R1B1K2R w KQkq -|b5c6 d6b4 c1d2 b4c3|762|pin
24eHW|8/5p2/4pk2/PP6/6P1/2r5/3p2PP/3B2K1 w - -|a5a6 c3c1 g1f2 c1d1|668|pin
1HyiF|3b4/6kp/4p1p1/p1R5/P3P3/6P1/5P1P/6K1 w - -|f2f3 d8b6 g1f1 b6c5|762|pin
2y7yL|8/3Q1pkp/p5p1/1p1p4/1PnP4/6P1/P3rPKP/8 w - -|d7d5 c4e3 g2f3 e3d5|797|pin
0fivA|rnb1kb1r/pp3ppp/1qp1p3/3pP3/3P4/2Q2N2/PPP2PPP/R1B1KB1R w KQkq -|c1e3 f8b4 e3d2 b4c3|775|pin
0162G|2r1kb1r/1p3ppp/p7/3ppP2/8/1P1PBP2/P4RPP/R5K1 w k -|a1c1 c8c1 e3c1 f8c5|777|pin
0oHSu|7r/6k1/3p2p1/p1p3P1/2B4P/P1P1KP2/1P6/8 w - -|c4e6 h8e8 e3d3 e8e6|765|pin
1QVOf|2r4k/p3R1p1/bp5p/4p3/4P3/1B5P/P4PP1/2rR2K1 w - -|e7e5 c1d1 b3d1 c8c1 g1h2 c1d1|738|pin
3fBuW|3b4/8/1p1k4/4R3/7p/3K2pP/P5P1/8 w - -|d3d4 d8f6 d4e4 f6e5|747|pin
3emuB|2q5/p4kpp/1ppn1p2/3p4/3P1QP1/3P1N1P/PP3KP1/8 b - -|c8e6 f3g5 f7e7 g5e6|977|pin
0LGTB|r1b3k1/pp3rpp/8/3pn1q1/8/7P/PPB2PP1/RN1Q1RK1 w - -|d1d5 e5f3 d5f3 f7f3|973|pin
0HWsD|8/p3Qpqk/1p4p1/2r5/7P/P7/1PP5/1K3R2 b - -|c5d5 f1f7 d5d1 b1a2 g7f7 e7f7|881|pin
3FKVA|6k1/pp4p1/5nbp/2pq1p2/8/PPB5/3N3P/2R2BK1 b - -|f6g4 f1c4 g4e3 c4d5|834|pin
06Z8B|3r4/1b2kp1p/2q1pp2/1pb5/8/1B3N2/1PP1QPrP/4R1RK w - -|g1g2 c6f3 e2f3 b7f3|980|pin
1IYoS|8/5k2/5n1r/3pQ3/3P2P1/7P/7K/8 w - -|g4g5 f6g4 h2g3 g4e5|947|pin
2eAiO|r3k2r/ppp2ppp/8/8/3PP1q1/8/PP1P2B1/RNB2K1R b kq -|e8c8 g2h3 g4h3 h1h3|922|pin
27sb3|4r1k1/ppp4p/4P1p1/4p3/6P1/2P1b1P1/PP4BK/5R2 b - -|e8e6 g2d5 g8g7 d5e6|872|pin
11Qy4|2kr3r/1ppqb3/p4pp1/2p4b/2NPP3/4BP1P/PPQ1K3/R6R b - -|c5d4 c4b6 c8b8 b6d7|992|pin
3rQPk|r7/1nr2pk1/p2q2pp/1p6/1P1P2Q1/P3N3/5PPP/1B3RK1 b - -|a8d8 e3f5 g7h7 f5d6|914|pin
1AsaD|r1b2rk1/1p3ppp/p3p3/4P3/2B1Nn2/8/PP3P1P/R4KR1 b - -|c8d7 e4f6 g8h8 f6d7|963|pin
2AwtN|7k/pp6/5p2/5n2/2P1N1RP/1P4P1/r4P1K/8 w - -|h2g2 f5e3 g2h3 e3g4|905|pin
00XL2|2kr3r/ppp3pp/6q1/3Pnp2/1PP1p3/7P/P2QNPP1/R4RK1 w - -|d2d4 e5f3 g1h1 f3d4|999|pin
0PQVC|3q2k1/3P1pp1/p6p/4p3/P2bN3/6QP/5PP1/6K1 b - -|d8d7 e4f6 g8f8 f6d7|891|pin
0wJkk|8/2k2p1p/2ppb1p1/P1n5/4P3/2NB1P2/1rPK1P1P/R7 w - -|a5a6 c5b3 d2d1 b3a1|996|pin
3MwT7|1q4k1/R4ppp/1p2p3/8/1PP5/Q4P1P/3r1P2/6K1 b - -|h7h6 a7a8 d2d1 g1g2 b8a8 a3a8|840|pin
3HiCj|8/2R2pk1/3r2p1/7p/3NK3/8/8/8 b - -|d6d8 d4e6 g7f6 e6d8|968|pin
088zv|2r3k1/1pp3b1/p5p1/2Pq1p1p/5P2/P3P2P/6P1/2Q2B1K b - -|c8e8 f1c4 d5c4 c1c4|899|pin
1DOZ2|5b1r/p4kpp/5p2/P3p3/B1Nr4/Pp3P2/2p2PKP/R1R5 b - -|d4c4 a4b3 f7g6 b3c4|936|pin
3pP6y|r3k2r/ppp2ppp/3b3q/3p1B1n/2PP1P2/4P3/PP2Q2P/RNB2R1K w kq -|c4d5 h5g3 h1g2 g3e2|912|pin
0wTHd|5r2/7k/3R1npp/1p6/1P6/1B3p1P/5KP1/8 w - -|g2f3 f6e4 f2e3 e4d6|972|pin
1QuvG|r4rk1/2q3pp/p1p1pp2/1p6/4Nn1Q/6R1/PPP2PPP/4R1K1 b - -|e6e5 e4f6 f8f6 h4f6|1199|pin
2Paew|5rk1/pp2Qpbp/2r2np1/3q4/8/1N6/PP3PPP/R1B1R1K1 b - -|f8e8 e7e8 f6e8 e1e8 g7f8 c1h6|1062|pin
3j0mc|2r4k/p4pp1/8/4R3/1P1P4/6PP/3QKP2/7q w - -|d2e3 c8c2 e2d3 h1d1 d3e4 c2e2|1149|pin
43iIT|r2qk2r/pppn1pb1/3p1np1/8/3P1p2/2N2P2/PPPQ2PP/2KR1BNR w kq -|d2f4 g7h6 f4h6 h8h6|1149|pin
3YqNv|8/pp2r1kp/5rp1/8/3Qp2q/1P2P3/P4PK1/2R2R2 b - -|g7h6 f1h1 f6f2 g2g1 h4h1 g1h1|1172|pin
3okK9|5r1k/2q2r1p/2b3p1/p3R3/p7/2PP4/QB3PPP/3R2K1 b - -|c7e5 c3c4 e5b2 a2b2|1134|pin
16cNn|5r2/1p3bk1/5p2/pP2p3/P1P1Pq1p/3Q1P2/5BP1/5K1R w - -|h1h4 f4c1 f2e1 f7c4 d3c4 c1c4|1063|pin
1UNgx|4kb1r/3p4/p3p3/1p2qpp1/3r4/P1P2PPp/1P3Q1P/R4RK1 w k -|f2d4 f8c5 d4c5 e5c5|1141|pin
3jUC3|r3k1r1/ppp1qp1p/2np2p1/8/2P1PP2/8/PP1Q2PP/2KR1B1R b q -|e7e4 d1e1 e4e1 d2e1|1094|pin
14bqG|r2qk2r/ppp1ppb1/2np4/4Pbp1/3P4/6B1/PPPQ1PPP/2KR1BNR w kq -|d2g5 g7h6 g5h6 h8h6|1168|pin
01yds|2r3k1/5p2/4b1p1/2Q1P2p/4KP2/6P1/7P/8 w - -|c5d4 c8c4 d4c4 e6c4|1160|pin
2uftX|r3k3/p2qbp2/1p1p4/3P2p1/1PPN1p2/3B4/P4PK1/4Q3 b q -|e8c8 d3f5 d7f5 d4f5|1127|pin
3SmI9|r1r3k1/p4ppp/4p1N1/3p4/5QPq/1P6/P4R2/4R1K1 b - -|h7g6 f4f7 g8h7 f2h2 h4h2 g1h2|1170|pin
0jBsn|7r/5kb1/3p2p1/BP1Ppp2/2P1n3/4q1P1/2Q4P/R4R1K w - -|c2g2 e4g3 g2g3 e3g3|1199|pin
1YNux|3qr1k1/p2b1pBp/2p2b2/2p2P2/3pP3/P5QP/BrP3P1/R4RK1 b - -|f6g7 f5f6 d8f6 f1f6|1106|pin
3vvjt|r5k1/pp3ppp/2n2n2/3p1q2/3P4/3bQP2/PP2NKPP/2R2B1R w - -|e2g3 f6g4 f2e1 g4e3|1159|pin
0oVgv|r6r/pp4p1/1nk3bp/5p2/3pNPPq/1B1P3P/PPP1Q3/R2K3R w - -|g4f5 g6h5 e2h5 h4h5|1185|pin
3LIMA|5Bk1/p7/4p2p/4p1p1/2n1P3/2P3P1/PP3n2/2K1R3 b - -|g8f8 e1f1 f8g7 f1f2|1046|pin
1pOrT|8/pR1rrk1p/2P3p1/5p2/3p4/8/P2K2PP/1R6 b - -|d7c7 b7c7 e7c7 b1b7 f7e8 b7c7|1163|pin
3Bq83|2r2k2/1p4q1/p1n1r2Q/2pn1p2/8/2P3P1/PP3PKP/3RR3 w - -|h6e6 d5f4 g2f1 f4e6|1049|pin
25wgw|r3k2r/1pq1bppp/p3p3/3bP3/3Q4/1B6/PPP3PP/R1B2RK1 w kq -|b3d5 e7c5 c1e3 c5d4|1088|pin
0iVzE|2Rr2k1/pQ4p1/4p2p/5pq1/3r1n2/4N3/PP3PPP/5RK1 b - -|d4d7 b7d7 d8c8 d7c8|1308|pin
3JV39|r6r/3nkpp1/p2qp2p/1p1b4/3N1P2/8/PPPQ2PP/2K1RB1R b - -|h8d8 d4f5 e7f8 f5d6|1299|pin
25TQn|6bk/6p1/1p5p/p6P/6P1/5RK1/3Q4/6q1 w - -|d2g2 g1g2 g3g2 g8d5 g2h3 d5f3|1391|pin
2IfF9|r6k/p3Q1p1/1p1p1p2/4pP2/4P2q/P1PP4/2P2nK1/5R2 b - -|f2g4 f1h1 g4e3 g2g1 h4h1 g1h1|1313|pin
329Hc|4rb1k/RB3p1p/5qp1/1p1N4/1B1P4/4P2P/4KPP1/8 b - -|f6d4 b4c3 d4c3 d5c3|1324|pin
0wkc8|r1b2n1Q/ppq2kp1/2p1pr1p/8/4BPP1/2P5/PP5P/3R1RK1 b - -|f6f4 f1f4 c7f4 d1f1|1364|pin
1s9b4|8/5pk1/5bpp/3p4/R1n1p1P1/6KP/4NP2/8 w - -|e2f4 f6e5 g3g2 e5f4|1302|pin
21usM|1r3r1k/1p2b1pp/6p1/p2pN3/P2P4/2P5/1P3PP1/2KR3R b - -|f8f2 e5g6 h8g8 g6e7|1263|pin
1cxX8|8/6rk/pp1pRp2/3P4/2P4q/1P2Q3/P4K2/8 w - -|f2e2 g7g2 e2d3 g2g3 e3g3 h4g3|1393|pin
0Safj|3r3r/2Q4p/R3p3/2np4/2kq1P2/7P/2P3PK/8 b - -|d8c8 a6a4 c4b5 c7a5 b5c6 a4d4|1350|pin
2Gs9t|r1r3k1/ppp2p1p/6p1/4B3/8/8/PPP2PPP/4KB1R w K -|f1d3 c8e8 f2f4 f7f6 e1f2 f6e5|1330|pin
3XlSQ|b4bk1/5p2/p1q1pBp1/4P2p/2Pp1P2/1P6/P2Q2PP/4N1K1 w - -|d2d4 f8c5 d4c5 c6c5|1209|pin
0Aceb|8/2p2Qbk/pp2P3/5p2/P5b1/3q4/5R2/6K1 b - -|d3h3 f2h2 h3h2 g1h2|1306|pin
3XslS|r2q1rk1/p2bbppp/1pp5/3p3n/3QPP2/2NB3P/PPPB2P1/4RRK1 w - -|e4d5 e7c5 d4c5 b6c5|1267|pin
2GeiJ|7R/5kn1/3pnqp1/p7/PpB1P1P1/5P2/P1P5/1K1R4 b - -|f6f3 d1f1 f3f1 c4f1|1305|pin
3xEqV|5rk1/3n1p1p/1pN1p1pQ/p2pP3/8/P3P1P1/1q4PP/5RK1 b - -|b2c3 c6e7 g8h8 e7g6|1383|pin
3sVKo|1k1r4/8/1p1q2p1/5PQp/8/3b3B/6PP/4B1K1 b - -|d3f5 e1g3 b8b7 g3d6|1264|pin
0QUHC|8/5pkp/p5p1/r7/1qp1Q1P1/4P3/P1K1BP1P/R7 w - -|e4c4 a5c5 c4c5 b4c5|1390|pin
27ZQp|1k4rN/ppp4p/2np4/7p/5q2/7P/PPP2PK1/R3Q1R1 w - -|g2f1 f4c4 e1e2 g8g1 f1g1 c4e2|1388|pin
0DMKF|7r/1bRnkppp/4p3/4P3/3N1B2/8/rP4PP/5R1K b - -|b7d5 f4g5 f7f6 e5f6|1297|pin
1pdzy|2r2k2/5ppp/2p2n2/pp3p2/5N2/3Q4/1qP2PPP/3R2K1 b - -|a5a4 d3d6 f8g8 d6d8 f6e8 d8c8|1339|pin
18GEz|2r4r/8/2R5/1p2p1pk/4P3/1BKP4/1PP4N/8 w - -|b3d5 c8c6 d5c6 h8c8|1438|pin
0Svc3|2R2r1k/6p1/p6p/1p1r4/8/4QP2/P2q1P1P/2R3K1 b - -|f8c8 c1c8 d5d8 e3d2|1499|pin
2iIE3|7r/2kN3p/2q2pp1/2R1p3/pP1n4/P4b1Q/6PP/7K b - -|f3g2 h3g2 c7d7 c5c6|1434|pin
2vLHP|5br1/p4p2/1r2bNk1/4Q1Bp/2P4P/8/P4PPK/8 w - -|f6g8 f8d6 g8e7 g6h7 e5d6 b6d6|1406|pin
0bvGO|5rk1/pp4p1/4br2/3p3p/3Qp3/4Pq1P/PPP5/2KN1RR1 b - -|f3h3 f1f6 f8f6 d4f6|1413|pin
1uYCw|3r2k1/pR3bpp/4pP2/8/2B2B2/b7/4KPPP/8 b - -|d8d4 b7b8 a3f8 f6g7|1499|pin
1QC52|r1b2rk1/pp3ppp/5P2/2pQ4/8/4P3/Pq4PP/R4RK1 b - -|c8e6 d5g5 b2f6 f1f6|1557|pin
0HNoW|2r2rk1/p2n1p2/1p2p1BR/4q3/8/P2Q4/1P3P2/1R3K2 b - -|f7g6 d3g6 e5g7 g6e6 f8f7 h6g6|1467|pin
3LAaS|6k1/6bp/1p6/1P1q4/Pp1prrQ1/1P5P/6BK/4R3 w - -|g4f4 g7e5 e1e4 e5f4|1404|pin
0kRWH|r3k1nr/pp1b1ppp/2q1p3/4P3/1Q6/5N2/4BPPP/3RK2R b Kkq -|g8h6 d1d7 e8d7 e2b5|1543|pin
1ZdWc|1r1q2k1/6b1/3p2p1/2pP3p/1p2r1b1/3NB3/1P1QN1P1/R4RK1 w - -|e2g3 e4e3 d2e3 g7d4 e3d4 c5d4|1420|pin
3iR55|4r1k1/1p3p2/2p4p/5Np1/5b2/2PQ3P/PP3PP1/3Rq1K1 w - -|d1e1 e8e1 d3f1 f4h2 g1h2 e1f1|1536|pin
1aupP|2r3k1/1p3b1p/p5p1/5p2/8/1BB4P/P4PP1/4R1K1 b - -|c8c3 e1e8 g8g7 e8e7 c3b3 a2b3|1539|pin
3gr0R|5b2/5k2/5P2/3p2P1/3N2RP/1K6/1PP1p2r/8 w - -|d4f3 h2h3 c2c3 h3f3|1459|pin
2rvFl|r5k1/4bp2/1p2p1p1/1nrpP1Pp/PP1Q1P1P/2N5/2P2K2/R7 w - -|a4b5 a8a1 b4c5 e7c5 d4c5 b6c5|1507|pin
0r1oP|3r2k1/2QP1p2/1p3qp1/4p2p/1P1bPp2/5B1P/5PP1/2R3K1 b - -|f6e7 c7d8 e7d8 c1c8|1544|pin
09amb|4k1r1/1ppb1p2/p3p3/3nn3/7Q/P1qB4/2PN1PPP/3R1RK1 w - -|d2e4 e5f3 g1h1 f3h4 e4c3 d5c3|1416|pin
1VKbF|r1bq1r2/ppp2pk1/3b3p/5p2/3Q4/1P3N2/P1P2PPP/R1B3K1 b - -|d8f6 c1h6 g7g6 f3h4|1535|pin
3KSYQ|5rk1/1p3qp1/p6p/7P/6Q1/1B5K/Pb3r2/R3R3 b - -|f2f3 g4f3 f7b3 f3b3|1538|pin
2JXT7|r2q1rk1/pp2bppp/8/1N2QP2/8/7P/PPP2P2/R3KB1R w KQ -|h1g1 e7b4 c2c3 f8e8 e5e8 d8e8|1593|pin
3rxjm|r3k3/1b3p2/pp2pp2/2b5/1nB2q2/PQ3N2/1P3PPP/4RNK1 b q -|b4d5 c4d5 b7d5 b3d5|1445|pin
2CRpr|2krr3/1p1q1p2/p2p2p1/2pP3p/3p1b1P/QR6/PPP2PB1/1K1R4 b - -|d7g4 g2h3 g4h3 b3h3|1605|pin
1YABf|r2k2nr/pppq2b1/5nQp/4P3/5R1P/2N5/PPP3P1/R5K1 b - -|f6e8 a1d1 d7d1 c3d1|1694|pin
2u4e6|2r3r1/pp5p/2nk1p2/3np3/B7/P5BP/3R1PP1/5RK1 b - -|c6d4 d2d4 g8g3 d4d5|1644|pin
1bHSP|3q1k1r/4ppbp/6p1/1Q6/8/3p4/P1P2PPP/R3KB1R w KQ -|a1d1 g7c3 d1d2 d3c2|1659|pin
0apy3|2b3k1/6pp/8/1p1q4/2p3P1/4b1P1/1PB1Q1K1/R7 w - -|g2h3 d5h5 h3g2 c8b7 e2f3 b7f3|1623|pin
3Aoeq|6B1/p2r3p/6pk/6q1/8/7b/PQ3PPP/4R1K1 w - -|f2f3 d7d2 b2d2 g5d2|1629|pin
0Qof6|3q1r1k/7p/2p1P1pP/p4p2/5P2/1P2P3/1Q4PK/8 b - -|d8f6 e6e7 h8g8 b2f6 f8f6 e7e8q|1748|pin
15POc|3rk2r/1q3p2/p5Bp/1p2P3/1P1B2Q1/P7/5PbP/2R3K1 b k -|h8g8 g4e6 b7e7 g6f7|1722|pin
3gMU0|r4b1r/1p4p1/2p1Qnkp/7q/p1PP4/7R/PP1B1PP1/2KR4 b - -|h5g4 h3g3 g4g3 f2g3 a8e8 e6h3|1688|pin
2Y8gB|3qr1k1/1pr2R1p/p2p2p1/3Pb3/4P1P1/1P1p3P/P1N2Q2/5RK1 w - -|c2d4 e5d4 f2d4 c7f7 f1f7 g8f7|1627|pin
2crrP|2r3k1/pp3ppp/1q6/5b2/5B2/2Q5/PP2PPPP/4KB1R w K -|c3b3 b6a5 f4d2 c8c1 b3d1 c1d1|1632|pin
1U88l|2kbQ3/1pp3rp/p7/3r1q2/5B2/6P1/PP3P1P/3RR1K1 w - -|d1c1 f5f4 e8e6 d5d7|1607|pin
02Q8P|r2q1rk1/5p1R/ppb1p1p1/n7/P2P1B2/2PB4/5PPP/1R1Q2K1 b - -|g8h7 d1h5 h7g8 d3g6 f7g6 h5g6|1708|pin
1D728|8/2p3pk/p6p/3Qp2b/2Np3q/3P2rP/P2B3K/1R3R2 w - -|d5d7 h5g4 d7g4 g3g4 d2e1 h4h5|1621|pin
0Bu5N|3r4/5pk1/6pp/3PPn2/8/5BqP/4Q1PK/4R3 w - -|h2g1 f5d4 e2e3 d4f3 e3f3 g3e1|1736|pin
05Syx|6r1/pp3prk/1bpp4/8/1P1Pn1q1/P2B2B1/3Q1PK1/R4R2 b - -|h7h8 f1h1 g7h7 h1h7 h8h7 a1h1|1705|pin
2PBlC|r2q1rk1/1b3ppp/p2p1P2/1p1Bp3/8/2P5/PP4PP/R1Q2RK1 b - -|b7d5 c1g5 d8f6 f1f6|1603|pin
2HBR0|4k3/qp1b1pp1/p3p3/P2pP1p1/1P2r3/1R6/3Q1RPN/6K1 w - -|g1f1 d7b5 f1g1 e4e2 d2e2 b5e2|1767|pin
0jnGC|r4r1k/3b3p/3P1b1P/p2PBp2/1q4p1/2Q2P2/PP1KB3/5RR1 w - -|f3g4 f6e5 c3b4 a5b4|1631|pin
0a2gC|r6r/1k3B2/ppq2b1p/2pn4/P7/2PP2BQ/6NP/4R1K1 b - -|f6c3 f7d5 c3d4 g1h1|1772|pin
2f2m5|4r1k1/pr3pp1/1b4qp/8/8/P1Q2NBb/B1P2PP1/R4RK1 w - -|g2h3 g6g3 g1h1 g3h3 f3h2 h3c3|1641|pin
0lF9z|7R/5p2/4rk2/8/5K2/8/8/8 b - -|e6b6 h8h6 f6e7 h6b6|581|skewer
0J1zL|8/5p1r/2k1pP2/8/6P1/P7/1R3K2/8 w - -|a3a4 h7h2 f2e1 h2b2|578|skewer
3Nwzb|2b5/pp3k2/5p1p/3p2p1/3P2P1/3BKP2/PP4P1/8 b - -|f7e6 d3f5 e6d6 f5c8|557|skewer
1Tx78|8/8/1pk3r1/6pp/2pp4/R4PPP/1P3K2/8 b - -|b6b5 a3a6 c6d5 a6g6|555|skewer
1Zz0n|3k3r/2r2pp1/Rp2p1p1/1P1pP3/1P6/4P3/6PP/4R1K1 b - -|c7b7 a6a8 d8e7 a8h8|572|skewer
0jlPV|1k6/2p5/1p1p1p2/p7/P2Np2r/2P5/4PP2/R4K2 w - -|e2e3 h4h1 f1g2 h1a1|567|skewer
2EDu1|r2k4/6Rp/3p4/p7/8/8/3K1PPP/8 b - -|a5a4 g7g8 d8e7 g8a8|571|skewer
2UN0W|8/2r1k3/1p5R/p7/P2K4/1P6/8/8 b - -|c7b7 h6h7 e7d6 h7b7|576|skewer
2RmF6|3k3r/p4ppp/4p3/8/8/4PP2/Pn2KP1P/1R6 b - -|b2c4 b1b8 d8c7 b8h8|576|skewer
0lumd|8/p2R4/1pp5/4k3/2P5/1P6/P3r3/1K6 b - -|a7a5 d7e7 e5f5 e7e2|585|skewer
45B5L|r2k4/7R/p2p1p2/b1p4p/2P3p1/3N2P1/5PKP/8 b - -|a5c3 h7h8 d8c7 h8a8|593|skewer
0695y|8/8/8/2k5/r7/2K3R1/8/8 w - -|c3d3 a4a3 d3e4 a3g3|580|skewer
3dtEt|8/8/6k1/8/5PP1/1r3K2/7R/8 w - -|f3e2 b3b2 e2d3 b2h2|597|skewer
24ML2|8/8/2r2k2/7R/4pp1p/7P/5P2/5K2 b - -|f4f3 h5h6 f6f5 h6c6|592|skewer
09F87|2r3k1/p2r1pp1/1p6/4PpP1/3p3R/7R/PP5P/6K1 b - -|g8f8 h4h8 f8e7 h8c8|536|skewer
2dtzK|4b3/8/3k4/p2p1pp1/2pP4/P1P1PP2/4K3/3B4 b - -|d6c6 d1a4 c6d6 a4e8|589|skewer
2wzbV|r4rk1/p4ppp/b1p1p3/4P3/3pN3/5Q2/qPP2PPP/2KR3R w - -|d1d4 a2a1 c1d2 a1h1|542|skewer
078kF|r7/5ppp/8/1pk5/2b5/5P2/P2R2PP/K1R5 w - -|a1b2 a8a2 b2b1 a2d2|697|skewer
2FeK5|4R3/8/5k2/3bp3/8/8/6p1/6K1 b - -|d5f3 e8f8 f6e6 f8f3|795|skewer
40f2S|8/5k2/3qp1p1/3p4/3P4/4PK2/2p5/7R b - -|d6c7 h1h7 f7f6 h7c7 c2c1q c7c1|604|skewer
0vtQF|8/1N3ppk/P1b5/7p/5K2/1Q5P/5r2/8 w - -|f4e3 f2f3 e3d4 f3b3|727|skewer
18IFy|8/1p5r/p1pBk3/2P1p1p1/1R6/1P4K1/8/8 w - -|g3g4 h7h4 g4g5 h4b4|753|skewer
33ggH|8/8/5k1r/1PP5/4P3/2R3K1/8/8 w - -|g3f3 h6h3 f3g4 h3c3|695|skewer
301jF|8/1p3k2/p1p2p1p/P7/1P1P1QP1/2P3PK/8/4r3 w - -|f4h6 e1h1 h3g2 h1h6|786|skewer
3nVmy|8/1p6/p7/7R/Pr2k3/5p2/5K2/8 b - -|b4a4 h5h4 e4d5 h4a4|720|skewer
3nTwy|6k1/7p/8/1p2pp2/6P1/P1P4P/1P5r/1R3K2 w - -|g4f5 h2h1 f1e2 h1b1|764|skewer
0TqTL|8/2k5/7r/5K2/R7/4P3/8/8 w - -|f5e4 h6h4 e4f5 h4a4|766|skewer
02QUU|4k3/4bppp/pp6/4P3/P2PP3/6P1/5K1P/2B5 w - -|f2e3 e7g5 e3e2 g5c1|734|skewer
1RQbc|8/5k1r/8/8/R5K1/8/8/8 w - -|g4f4 h7h4 f4e5 h4a4|681|skewer
3KLEI|8/3R2pk/p4p1p/1p3P2/6PP/P1PK4/1P6/4r3 w - -|d7d6 e1d1 d3e4 d1d6|679|skewer
0aOTM|2q2k2/1p6/p3p3/3p3Q/2PP4/1P5K/6P1/8 b - -|d5c4 h5h8 f8e7 h8c8|781|skewer
1eOHo|2r5/4k1pR/4p1P1/pp1pPpK1/8/P7/5P2/8 b - -|e7f8 h7h8 f8e7 h8c8|634|skewer
1tURW|1r6/5b2/2k1p1pp/p1PpBp2/5P2/1q2P1PP/2RKQ1B1/8 w - -|c2b2 b3b2 e5b2 b8b2 d2d3 b2e2|767|skewer
2GrV2|4Q3/pp6/2p2pk1/8/7p/P7/1PP3q1/1K6 b - -|g6g5 e8g8 g5f4 g8g2|701|skewer
1rJiT|r6R/8/1PK5/8/8/6k1/7p/8 w - -|h8a8 h2h1q c6c7 h1a8|757|skewer
3Gz3G|5k2/p4P2/2p5/8/r2K3P/2p2R2/2P5/8 w - -|d4c3 a4a3 c3b4 a3f3|760|skewer
0RHPN|8/pp2kr2/4p3/6P1/8/1P3PK1/P2B4/8 b - -|f7f8 d2b4 e7d7 b4f8|640|skewer
3cjPZ|8/6R1/1p4pp/2p2k2/5r2/2K4P/6P1/8 b - -|f4f2 g7f7 f5e5 f7f2|784|skewer
0NeaS|6R1/p7/1p4R1/8/4k1P1/4b3/PP5r/1K6 w - -|g6c6 h2h1 b1c2 h1c1 c2b3 c1c6|849|skewer
48cpL|R7/2k5/2p5/1p5P/p5r1/6P1/7K/8 b - -|g4g7 a8a7 c7b6 a7g7|926|skewer
1JQm4|1b6/8/p1k2B2/1p3p1p/1P1K1PpP/P5P1/8/8 b - -|c6d6 f6e5 d6d7 e5b8|843|skewer
3OTMp|2k5/5R2/p2R2p1/6b1/6P1/7P/2K4r/8 w - -|c2d3 h2d2 d3c4 d2d6|964|skewer
0BAk9|2r5/5pk1/4pqp1/p2p3R/3P1PQ1/1PP4R/1r4P1/6K1 b - -|b2b3 h5h7 g7f8 h7h8 f8e7 h8c8|890|skewer
1AYva|7r/6K1/7P/8/6p1/2pk2P1/8/5R2 b - -|h8d8 f1d1 d3e2 d1d8|881|skewer
04xSr|8/5k2/4r3/3K4/8/8/8/7R b - -|f7e7 h1h7 e7f6 h7h6 f6g5 h6e6|853|skewer
0Rx6L|4R3/3R4/p1k5/8/1p4p1/1P4b1/4K3/r7 w - -|d7d4 a1e1 e2d3 e1e8|921|skewer
1CWhp|8/6rp/1k6/1p2p3/1B1b1p2/5P2/R5PP/5K2 b - -|g7c7 b4a5 b6b7 a5c7|882|skewer
27fc9|3r4/p2r3p/2kP2p1/1p2Pp2/1PpK1P2/P1R5/5P1P/3R4 w - -|a3a4 d7d6 e5d6 d8d6 d4e3 d6d1|975|skewer
2AFuV|5R2/6pk/8/6P1/5K1P/1r3P2/8/8 w - -|f4f5 b3f3 f5g4 f3f8|977|skewer
3UQ8q|1r6/6k1/1rP2p1p/3Pq1pP/4P1P1/1B1KQP2/P7/1R6 w - -|b1c1 b6b3 a2b3 b8b3 d3c4 b3e3|956|skewer
2EcEE|7r/3q1k2/5p2/1pp5/3P3r/2P2PQ1/1P4P1/R3R1K1 w - -|e1e4 h4h1 g1f2 h1a1|999|skewer
0ZVv1|3R4/8/3n4/p1kp4/P5P1/1P6/2r2PK1/8 b - -|d6e4 d8c8 c5b4 c8c2|828|skewer
41TVf|8/1k6/2R5/2K5/8/1r6/8/8 w - -|c5d6 b3d3 d6c5 d3c3 c5d4 c3c6|856|skewer
0t5c3|8/8/8/p5R1/P3k3/2P3K1/r7/8 b - -|a2a4 g5g4 e4d3 g4a4|917|skewer
0bOcr|8/7k/7p/5p2/3B2P1/2P1R3/5PPK/3q4 b - -|d1g4 e3e7 h7g6 e7g7 g6h5 g7g4|963|skewer
2Oln4|6k1/p7/4p1p1/K1Pp4/P1b5/1qB4R/1P6/8 b - -|b3b7 h3h8 g8f7 h8h7 f7e8 h7b7|865|skewer
1JuNp|8/7k/6r1/7p/8/1Q6/3K4/8 w - -|d2e3 g6g3 e3f4 g3b3|802|skewer
1OHev|4rkr1/pp3p2/8/2R5/3n1P2/3P1B2/PP3P1P/4R2K b - -|d4f3 e1e8 f8e8 c5c8 e8e7 c8g8|874|skewer
2LE18|8/R6p/6p1/8/2k2r2/8/P5P1/3K4 b - -|f4h4 a7a4 c4b5 a4h4|975|skewer
1tZVN|8/3B4/1B1k4/8/4pnp1/5n2/5P2/3K4 b - -|d6e5 b6c7 e5d4 c7f4|1177|skewer
2chTW|8/R2np1k1/2Qp2p1/6Pp/1p1PP2P/1K1q4/8/8 w - -|b3a4 d3a3 a4b5 a3a7|1054|skewer
0IE5U|8/2RPk3/6p1/5p1p/1p1K3P/1P4r1/6P1/8 w - -|d4c4 g3c3 c4b4 c3c7 d7d8q e7d8|1142|skewer
0quHA|8/5k2/7p/p2Q4/7q/8/6P1/6K1 b - -|f7f6 d5d8 f6e5 d8h4|1100|skewer
0QS8v|1r6/p3k2Q/b3p3/3pq3/8/P1p1P1P1/5P2/1R4K1 b - -|e7f8 b1b8 e5b8 h7h8 f8e7 h8b8|1099|skewer
0VQ6X|2r1r3/6pk/p7/1p2N2P/3PK3/1P3P2/P7/4R3 w - -|d4d5 e8e5 e4e5 c8e8 e5f5 e8e1|1107|skewer
0xzZt|1b6/1P1R4/5k2/3K2p1/4B1P1/8/1r6/8 w - -|d7d8 b2d2 d5c4 d2d8|1123|skewer
3auqH|2r2r2/ppq2kb1/4b1p1/5p2/2P1p3/P1N4Q/1P2BPP1/1K1R3R b - -|e6c4 e2c4 c7c4 d1d7 f7e8 d7g7|1172|skewer
3mLZO|4r3/P6p/K4k2/8/2R1p1P1/8/8/8 w - -|c4e4 e8e4 a7a8q e4a4 a6b7 a4a8|1143|skewer
2sSG9|4k3/6R1/4p2p/1P3p2/1bN2P2/3K1rPP/8/8 w - -|d3d4 b4c3 d4c5 c3g7|1065|skewer
2DYpc|1QB5/6pk/7p/3K4/4P3/3q4/8/8 w - -|d5e5 d3g3 e5d5 g3b8|1195|skewer
0xU45|6k1/8/4NR2/4p3/8/3nPKP1/1r5P/8 w - -|h2h4 b2f2 f3e4 f2f6|1184|skewer
1fHTz|1K1r4/4k2p/P2n4/8/1Q6/8/8/8 w - -|b8c7 d8c8 c7b6 c8b8 b6a5 b8b4|1165|skewer
3N6ON|5rk1/2p2pp1/4p3/p3R3/P2P3R/2P5/2r2PKP/8 b - -|f8a8 e5h5 f7f5 h5h8 g8f7 h8a8|1121|skewer
1hunk|3r4/p7/1b3k2/2p3p1/2P1Pp2/3P1K2/3B1P2/R7 b - -|d8h8 d2c3 f6g6 c3h8|1123|skewer
3w3jE|2r2k2/5pp1/4p1p1/pP1p4/P1pq4/8/2K1Q3/7R b - -|d4e4 e2e4 d5e4 h1h8 f8e7 h8c8|1044|skewer
2kJtp|3rr1k1/1pp3p1/pb1p1p2/6q1/4P3/1NN4Q/PPP5/1K5R b - -|e8e7 h3h8 g8f7 h8d8 e7e8 d8d7|1194|skewer
2XLZL|4r1k1/5ppp/1p6/1q6/1BbP4/4P3/2Q2PPP/5RK1 w - -|f1b1 c4d3 c2c1 d3b1|1150|skewer
0lqE6|8/2Q5/8/p2pk3/7P/3q4/6PK/8 b - -|e5f5 c7h7 f5f6 h7d3|1128|skewer
3gbDk|8/8/4R1pk/1p5p/2pP4/2Pb2Q1/6PP/2q3K1 w - -|g1f2 c1f1 f2e3 f1e2 e3f4 e2e6|1183|skewer
0Ztz6|r5k1/pb3p2/1p1p3R/3P4/8/P2R4/KPP3P1/4r3 b - -|b7a6 d3g3 g8f8 h6h8 f8e7 h8a8|1011|skewer
3fVTm|8/2p2p2/p7/P1Nk4/1P6/3K1P1b/8/8 w - -|c5a6 h3f1 d3d2 f1a6|1254|skewer
0uvx3|5rk1/7p/6pP/p5r1/P1R2p2/2P2K2/8/5R2 w - -|c4f4 f8f4 f3f4 g5f5 f4g4 f5f1|1315|skewer
499KN|8/3b4/5p1p/3PpPp1/1p2P1P1/1P3k1P/3K4/5B2 w - -|d2d3 d7b5 d3c2 b5f1 d5d6 f1b5|1330|skewer
3Bc6i|2k5/R1P5/4p3/p2p2np/8/P5K1/8/8 b - -|g5f7 a7a8 c8c7 a8a7 c7d8 a7f7|1357|skewer
1FUOw|8/1pR5/8/k4pp1/1n6/1P3B1P/1K1r2P1/8 w - -|b2c3 d2c2 c3d4 c2c7|1387|skewer
3HA3p|8/8/4q3/8/8/2k1pKP1/8/3Q4 b - -|e6e5 d1a1 c3c2 a1e5|1216|skewer
0UVfO|8/pk6/3r3p/4Q1p1/1P2p3/P5PP/3r1KP1/8 w - -|f2e3 d6d3 e3e4 d2e2 e4d3 e2e5|1266|skewer
3ekZY|7Q/ppp5/3p1kp1/8/4P2P/8/PPn2qPK/8 b - -|f6e6 h8e8 e6f6 e8f8 f6e5 f8f2|1248|skewer
0wnqT|8/8/Q3k3/4P3/2p2PK1/2q4P/6P1/1r6 b - -|e6d5 a6d6 d5e4 d6g6 e4e3 g6b1|1363|skewer
2mpOZ|8/7p/6pB/2ppk3/2r1n1P1/2P4P/2R4K/8 b - -|c4c3 h6g7 e5d6 g7c3|1317|skewer
3Huqf|8/5K2/6Rk/8/8/6P1/5P2/7q b - -|h6h5 g3g4 h5h4 g6h6 h4g4 h6h1|1255|skewer
2dymV|1Q6/8/1kp1p1p1/pp6/P5P1/4q3/KP1r4/8 b - -|b6c5 b8a7 c5d6 a7e3|1366|skewer
3OeNs|3R4/6pk/8/8/8/6r1/7r/2K1R3 b - -|h7h6 d8h8 h6g6 h8h2|1301|skewer
3z0HO|r4rk1/p5p1/6p1/2pPp1P1/q3P2P/P1P3R1/2P5/R2QK3 w Q -|d5d6 a4e4 d1e2 e4h1 e1d2 h1a1|1243|skewer
2K24Z|8/4K1k1/1p3r1p/8/7P/1R6/8/8 b - -|g7g6 b3g3 g6f5 g3f3 f5g4 f3f6|1329|skewer
2cycg|r4Q2/2k4p/1p1p2p1/8/1PB1KP2/6q1/8/8 w - -|f8a8 g3g2 e4e3 g2a8|1235|skewer
0iMYX|6k1/1p1r1p2/p1r1p1p1/3pP1P1/3P4/P1P3K1/1P3R2/7R b - -|c6c8 f2h2 g8f8 h2h8 f8e7 h8c8|1315|skewer
3vdQl|4r1k1/p1q3pp/1p2p1n1/3p4/3Pp3/4Q3/PBr2PPP/2R2RK1 b - -|e8c8 c1c2 c7c2 f1c1 c2b2 c1c8|1378|skewer
0JZHG|r5k1/pp3pp1/3p4/4p3/2PnP3/4K2R/nP4P1/3R4 b - -|a8c8 d1h1 f7f5 h3h8 g8f7 h8c8|1327|skewer
1KFd7|r1bq4/ppp1k1pp/2np1r2/4p1B1/3P4/1BP5/PP2K1PP/RN1Q3R w - -|d4e5 c8g4 e2e1 g4d1|1276|skewer
0SI1d|8/8/8/1R6/6K1/1pk3P1/7r/8 w - -|g4f5 h2h5 f5f4 h5b5|1271|skewer
0uv4N|8/8/1k3p1p/p1p1b3/P1BrP3/1P2K2P/8/7R w - -|h1g1 d4c4 b3c4 e5d4 e3f4 d4g1|1446|skewer
2ogzE|7r/2R3k1/8/6K1/8/8/8/8 b - -|g7g8 g5g6 g8f8 c7c8 f8e7 c8h8|1518|skewer
0ypij|r2k4/7R/p3p3/3pN3/1p2nP2/8/6P1/6K1 b - -|a6a5 h7h8 d8e7 h8a8|1402|skewer
26jgA|4k1r1/p4p2/1qp1p3/3pPpP1/3P1P2/3Q4/PP6/5RK1 b - -|b6b2 f1b1 b2a2 b1b8 e8d7 b8g8|1480|skewer
0xuoR|7k/6b1/2p4p/p1N3p1/3pp1P1/1P5P/P3p1K1/6B1 w - -|g2f2 d4d3 c5e4 g7d4 f2e1 d4g1|1543|skewer
0jAjh|6K1/6P1/5k2/7q/8/8/R7/8 b - -|f6g6 a2a6 g6g5 a6a5 g5g4 a5h5|1485|skewer
16QHA|2r1k1nr/pp1b1ppp/8/q7/4p3/P1P1P3/3Q1PPP/R1B1KB1R b KQk -|a5c3 d2c3 c8c3 c1b2 c3c2 b2g7|1415|skewer
20IoM|b6r/p3kp2/2p1p3/1pN4q/3PQ1p1/4P1P1/PP3PK1/2R5 w - -|g2f1 h5h1 f1e2 h1c1|1491|skewer
0Xshm|8/p5Q1/1p2p3/3k2p1/4q3/P6P/1P1K1PP1/8 b - -|e4g2 g7b7 d5d4 b7g2|1445|skewer
1rEph|3K4/5k2/8/4Q1pP/3P2q1/8/8/8 b - -|g4h5 e5e8 f7f6 e8h5|1482|skewer
17kL9|1k6/qp4r1/2nNp3/1Q1pPp1p/7P/P7/5PPK/1R6 w - -|d6b7 g7b7 b5c6 b7b1|1451|skewer
00coU|6k1/R7/5K2/1r6/5r2/p4N2/8/5R2 w - -|f6e7 f4f7 e7d6 f7a7|1459|skewer
0fR0o|8/p6R/2nk1p1B/5P1p/8/8/r1p3PP/2K5 b - -|c6b4 h6f8 d6e5 f8b4 a2a1 c1c2|1559|skewer
2Kn62|r5k1/1p1r1pp1/1qp1p1p1/p2n4/2R5/7R/1P2BPPP/2Q3K1 b - -|b6c7 c4h4 f7f5 h4h8 g8f7 h8a8|1418|skewer
28W5Z|1k1r1r2/ppp3pp/8/2b5/4Q1N1/2BP2P1/qPP4P/2KR3R w - -|h1f1 f8f1 d1f1 a2a1 c1d2 a1f1|1534|skewer
3BTFm|r1b3k1/1p4pp/p1p1p2r/3pPp2/2P2P1q/1PN1P1n1/PQ5P/2RR1BK1 w - -|h2g3 h4h1 g1f2 h6h2 f2e1 h2b2|1587|skewer
0QYNq|3q4/1p6/2b2kpp/pNp2p2/P1Pp2P1/3P4/1P5P/4Q1K1 b - -|b7b6 e1h4 g6g5 h4h6 f6e5 h6c6|1429|skewer
3vcLo|8/6pk/7p/3pP3/6b1/4P1B1/r4P2/3RK3 w - -|d1d5 a2a1 e1d2 a1d1 d2c3 d1d5|1454|skewer
0cnWj|rnb1k2r/pp3ppp/3p2q1/2p1p3/3PP1P1/5KB1/P4P1P/R2Q1BNR w kq -|d4e5 c8g4 f3g2 g4d1|1538|skewer
2nKi6|2bq2k1/r5P1/p2bprRp/1p1pNp2/5P2/3B1P1Q/PpP4P/1K1R4 b - -|d6e5 h3h6 f6g6 h6h8 g8f7 h8d8|1522|skewer
0nLmN|8/5Qb1/3p2p1/2p2kP1/2P2P1K/1r6/2q5/8 b - -|g7f6 f7f6 f5e4 f6g6 e4e3 g6c2|1471|skewer
1SxWa|7R/p7/6pR/6k1/5p2/6q1/6P1/7K b - -|f4f3 h6g6 g5g6 h8g8 g6f6 g8g3|1640|skewer
2TSKg|4r3/7p/p3k3/1p1pPr2/8/2R3P1/PP5P/4R1K1 b - -|f5e5 e1e5 e6e5 c3e3 e5d4 e3e8|1697|skewer
12Xq3|8/1p6/p7/4pQ2/8/2P3P1/PPK3k1/4q3 w - -|c2d3 e1b1 d3d2 b1f5|1637|skewer
2IZuC|1b1qk2r/5r2/pp2Q2p/2p5/PnP5/5P2/1P3P2/R1B1R1K1 b k -|f7e7 e6g6 e8d7 e1d1 d7c8 d1d8|1654|skewer
0YfUd|6R1/8/8/5k2/8/PK6/6p1/6r1 w - -|b3c2 g1a1 g8g2 a1a2 c2d3 a2g2|1794|skewer
1tJ9K|1k2r1BQ/1pp4p/1pnp4/8/5q2/2P5/PP1R3P/R1K5 w - -|b2b3 e8e1 c1c2 e1a1|1675|skewer
1azgK|8/3k4/8/8/6P1/1R6/1p3K2/1r6 w - -|b3b4 b1h1 b4b2 h1h2 f2e1 h2b2|1759|skewer
1EW7B|2k2r2/1p6/p1p5/8/3R4/2P1P2r/PP3p2/3R1K2 w - -|d4f4 f8f4 e3f4 h3h1 f1f2 h1d1|1651|skewer
0YEQv|3r2k1/3q2bp/5pp1/4p3/p1Q4B/1P1p3P/5PP1/3R2K1 b - -|d7d5 d1d3 d5c4 d3d8 g8f7 b3c4|1616|skewer
2JRtk|2r5/5pk1/5p2/p1P4r/4p3/4P1P1/P4P2/R1R3K1 w - -|c1c4 c8h8 g3g4 h5h1 g1g2 h1a1|1704|skewer
3DO6H|2b5/4k2R/8/4Kp2/6p1/8/8/8 b - -|e7d8 e5d6 d8e8 h7h8 e8f7 h8c8|1632|skewer
2pA0R|4R3/p1p2pkp/2p2bp1/8/8/BP1r1P1P/P7/7K b - -|f6h4 a3f8 g7f6 f8e7 f6f5 e7h4|1632|skewer
0yyPF|5rk1/p1p2pp1/5r1p/8/1Q2R2P/2P1Bq2/PP3P2/R5K1 w - -|e4f4 f6g6 g1f1 f3h1 f1e2 h1a1|1691|skewer
3FgTq|8/6kP/8/3QP3/1p6/3Kb3/1P1q3P/8 w - -|d3e4 d2g2 e4e3 g2d5 h7h8q g7h8|1739|skewer
3Y5TH|3r4/4k2R/3p2K1/p1pP3p/1pP5/7P/8/8 b - -|e7e8 g6f6 d8b8 h7h8 e8d7 h8b8|1761|skewer
1NcYP|2rr2k1/1pp2pR1/2n4p/p2bp3/8/PB1P1P2/1PP2P2/2K3R1 b - -|g8f8 b3d5 d8d5 g7g8 f8e7 g8c8|1631|skewer
33ASH|4k2r/pp3p1p/3Qbp2/4p3/q1p1P3/6P1/1R5P/1K5R b k -|a4c6 d6c6 b7c6 b2b8 e8e7 b8h8|1792|skewer
1airo|R7/P4k2/7p/6p1/8/r3p2P/4K1P1/8 b - -|h6h5 a8h8 a3a7 h8h7 f7e6 h7a7|1694|skewer
3owql|8/1B6/1K4p1/6kp/P7/6Pb/8/8 b - -|g5g4 b7c8 g4f3 c8h3|1609|skewer
0XsGC|1r3k2/5p1p/1q1p1Qp1/1P1P4/3B4/4P3/5PPP/1b4K1 b - -|b6d8 f6h8 f8e7 d4f6 e7d7 f6d8|1600|skewer
0HzmF|3r3r/5Rp1/1k5p/1Bp4q/QpP1P3/4K3/1P4P1/8 b - -|h5f7 a4a6 b6c7 a6a7 c7d6 a7f7|1664|skewer
2lKdb|1r4k1/p2b1p1p/2pq2p1/3pr3/7Q/1P1B3P/P1P2PP1/R3R1K1 w - -|h4f4 e5e1 a1e1 d6f4|595|discoveredAttack
1ct8h|4k3/pp1r3p/5p2/2pB1p2/2Pb4/1P6/P4PPP/3R2K1 w - -|d5e6 d4f2 g1f2 d7d1|553|discoveredAttack
1pIxn|5rk1/pb3ppp/1p2p3/4P3/5P2/3B4/P4P1P/3R2K1 b - -|f8d8 d3h7 g8h7 d1d8|535|discoveredAttack
0Eu4T|3r1rk1/p4ppp/1p3n2/2p5/2P2P1P/3BPK2/P5P1/1R1R4 b - -|d8d6 d3h7 f6h7 d1d6|575|discoveredAttack
2OfS7|5rk1/p1p2ppp/1p3n2/5b2/1P1rN3/P2BKP2/2P3PP/R5R1 b - -|f8d8 e4f6 g7f6 d3f5|543|discoveredAttack
3F6dK|r1b2rk1/pp3pbp/2nq2p1/3B4/8/5N2/PP3PPP/R1BQ1RK1 b - -|c6b4 d5f7 f8f7 d1d6|794|discoveredAttack
3liZf|1n1r2k1/p1r2pp1/1p1qp2p/8/3b3P/3B4/3R1PP1/1Q1KN2R b - -|d4f6 d3h7 g8h8 d2d6|772|discoveredAttack
1QH33|3r2k1/5p1p/p4p2/1p6/2bN4/P4P2/3R1KPP/8 b - -|g8f8 d4e6 f7e6 d2d8|698|discoveredAttack
3mYIC|rn1q1r1k/ppp3pp/3b1p2/3Q4/6N1/1n6/PPP2PPP/R1B2RK1 w - -|a2b3 d6h2 g4h2 d8d5|635|discoveredAttack
0kdvM|3bk3/5p2/p1q1p1p1/1pPrP3/1Q3P2/1P6/P1R3PP/2R4K w - -|b4e4 d5d1 c1d1 c6e4|663|discoveredAttack
49I7R|2r3k1/6p1/2p4p/pp6/2n1NP2/8/P1P3PP/4R1K1 b - -|c8e8 e4f6 g7f6 e1e8|632|discoveredAttack
0h81z|r1b1kb1r/ppp2ppp/2n5/4q3/4B3/6P1/PPPPQ2P/R1B1K1NR b KQkq -|f8c5 e4c6 b7c6 e2e5|759|discoveredAttack
2lbjC|rn1q2k1/pp3p2/3b1p2/3Q4/2pP3r/6P1/PPP2P1P/R4RK1 w - -|g3h4 d6h2 g1h2 d8d5|693|discoveredAttack
3KdEA|4r1k1/4qppp/3p4/2pPn3/8/2N5/1PP2PPP/3QR1K1 w - -|f2f4 e5f3 g2f3 e7e1 d1e1 e8e1|798|discoveredAttack
2vQJ2|1r4k1/pBp2p1p/6p1/8/2Pb4/6P1/P4P1P/1R4K1 b - -|f7f5 b7d5 g8f8 b1b8|698|discoveredAttack
0kQoW|1rb3k1/1pNr1ppp/p4n2/8/8/3B4/PPP2PPP/2KR3R w - -|d3f5 d7d1 h1d1 c8f5|642|discoveredAttack
3zpVL|rnb1k2r/1pq2ppp/p3p3/2Ppn1P1/5Q2/2N5/PPP2PP1/R3KBNR w KQkq -|e1c1 e5d3 c2d3 c7f4|781|discoveredAttack
1X3G4|r5k1/1p3ppp/p7/2rB4/P4P2/8/1PP3PP/3R2K1 b - -|a8d8 d5f7 g8f7 d1d8|610|discoveredAttack
1ccV5|r5k1/1b2bp2/pp4p1/2pNq2p/2P1p3/4P2P/PP1QBPP1/3R2K1 b - -|a8d8 d5e7 e5e7 d2d8 e7d8 d1d8|743|discoveredAttack
1hdhw|8/pp1k4/2pp2pb/8/5P2/3P1K2/PPPB4/8 b - -|d7e6 f4f5 e6f5 d2h6|793|discoveredAttack
1hnRC|r4k2/5ppp/4p3/4P3/2n5/5P1P/1B4PK/1R6 b - -|a8b8 b2a3 c4a3 b1b8|766|discoveredAttack
3dqqj|3r2k1/1p3pp1/p2q3p/3b4/5P2/2R5/PP1Q2PP/4R2K w - -|c3d3 d5g2 d2g2 d6d3|781|discoveredAttack
0DHT1|r3r1k1/pp3pp1/4p2p/1P1pPq2/P1pP4/2PnR3/2Q1NPPP/5R1K w - -|f2f4 d3f2 f1f2 f5c2|788|discoveredAttack
1sIGm|3r1k1r/6p1/2p5/p7/2K1R1q1/P7/1RQ5/8 b - -|g4f5 e4e8 d8e8 c2f5|717|discoveredAttack
0xRUq|r3q1k1/pp3ppp/2p5/8/4N3/b1P1Q2P/P4PP1/4R1K1 b - -|f7f5 e4f6 g7f6 e3e8 a8e8 e1e8|722|discoveredAttack
2da5j|3rr3/pp5p/5k2/2p5/5P1P/1P2P3/P2NK3/3R4 b - -|d8d7 d2e4 e8e4 d1d7|678|discoveredAttack
2skAK|7b/1b1k3p/p1p1p3/2PpPp1q/PP1B1Pr1/8/7P/R3QR1K w - -|e1e2 g4g1 h1g1 h5e2|938|discoveredAttack
0RI7y|3R2k1/p1p1p1bp/1p4p1/4P3/5r2/1P6/PBP3P1/2K5 b - -|g8f7 e5e6 f7e6 b2g7|944|discoveredAttack
2okS8|r1b2rk1/pp2ppbp/3p2p1/q1p5/Pn2PP2/1P1PBN1P/2PNQKP1/1R4R1 b - -|b4c2 d2c4 a5c7 e2c2|970|discoveredAttack
1zhxp|r2qk2r/pp3ppp/3bp3/8/2Pn4/5B1P/P4PP1/R1BQ1RK1 w kq -|d1d4 d6h2 g1h2 d8d4|910|discoveredAttack
0kZsD|2kr1bnr/ppp2p1p/1n3q2/3P4/4PBQ1/2P5/PP4PP/RN3RK1 b - -|c8b8 f4c7 b8c7 f1f6|982|discoveredAttack
2fPnH|6k1/p4p2/5n1p/6p1/8/4BPPP/3R2K1/2r5 b - -|a7a5 d2d8 g8h7 e3c1|996|discoveredAttack
1YQok|r1b2rk1/p2qnppp/1p2p3/4P3/8/3B4/PB1Q1PPP/1RR3K1 b - -|c8b7 d3h7 g8h7 d2d7|926|discoveredAttack
3qcY6|1rq2rk1/pbp2ppp/3p1b2/2p5/2Q1N3/5NP1/PPP1PP1P/R4RK1 b - -|c8g4 e4f6 g7f6 c4g4|906|discoveredAttack
2v9oi|q1b3nr/1p1pkppp/1Bn1p3/b7/4P3/2P5/PP3PPP/R2QKB1R w KQ -|d1a4 a5c3 b2c3 a8a4|957|discoveredAttack
0ihQL|2r2rk1/1p3p1p/p1bRp1p1/8/4PP2/1PB3PP/P1P2Rn1/6K1 w - -|g1g2 c6e4 g2f1 c8c3|978|discoveredAttack
49Qtk|8/2r1k3/2q1ppp1/2Pp3p/3Q3P/4P1P1/5PK1/2R5 w - -|d4c3 d5d4 g2h2 d4c3|868|discoveredAttack
1escA|r2b2k1/pn3ppp/1pN1p3/8/1PR2B2/6P1/P4P1P/6K1 b - -|a8c8 c6e7 d8e7 c4c8|805|discoveredAttack
109cE|r1b1r1k1/pp3ppp/2p5/2P1q3/3P4/P2B4/1P1Q1PPP/R4RK1 b - -|e5d4 d3h7 g8h7 d2d4|827|discoveredAttack
2TQRI|r1b1k2r/4bppp/p1p1pn2/3p4/3q1B2/2NB4/PPPQ1PPP/R3R1K1 b kq -|e8g8 d3h7 f6h7 d2d4|975|discoveredAttack
1CQtN|5r2/2k4p/1p3np1/p1p5/P1Rn4/3P3P/5RBK/8 w - -|c4c1 f6g4 h3g4 f8f2|963|discoveredAttack
02KdL|r5k1/p1p1rp1p/1p3np1/8/1QBq4/P1N3PP/1P3P2/5K1R b - -|a8e8 c4f7 e7f7 b4d4|981|discoveredAttack
0L2cp|4r1k1/2p2pp1/p1p2q1p/P7/Q1BN4/1P5P/2bN1PP1/6K1 b - -|f6d4 c4f7 g8f7 a4d4|985|discoveredAttack
1V0US|r1q2rk1/p3Rppp/Q3p3/4N3/2Bpb3/P1n1P3/5PPP/2R3K1 w - -|e3d4 c3e2 c4e2 c8c1|925|discoveredAttack
1dzp4|5qk1/1p4r1/p6Q/2PP4/1P2P3/P6P/6B1/6K1 w - -|e4e5 g7g2 g1g2 f8h6|900|discoveredAttack
428oy|3r1rk1/2Qb1p1p/p1n1p1p1/1p2P3/3N1Pq1/1B6/PPP3PP/3R1RK1 w - -|d4c6 d7c6 c7c6 d8d1 f1d1 g4d1|941|discoveredAttack
2Z40X|r6r/pp1n1pk1/2p1p3/3pP1q1/3P1nP1/2P1NB1p/PP1Q1P2/R4KR1 b - -|f4g6 e3f5 e6f5 d2g5|985|discoveredAttack
43in9|7r/R6P/3b4/1P2kp2/3p2p1/6K1/2P5/7R w - -|a7g7 e5f6 g3f2 f6g7|1191|discoveredAttack
1fC8S|6k1/pR1b1rp1/4p3/3pPp2/3n1Q2/3B4/r4P1P/3K4 w - -|f4d4 d7a4 d1c1 f7b7|1166|discoveredAttack
2DsiE|3r2k1/2r2pp1/7p/pQ1Bq3/Pp1pP1P1/7P/1P3RK1/8 b - -|c7d7 d5f7 d7f7 b5e5|1113|discoveredAttack
49K5g|8/1R4pp/2bk4/8/1pBp4/1P1P1rP1/6K1/8 w - -|b7g7 f3f7 g2g1 f7g7|1178|discoveredAttack
3mQcG|r5k1/pp1q1pp1/3brn1p/3p1Q2/2pP4/2P3B1/PP1N1PPP/R3R1K1 w - -|g3d6 e6e1 a1e1 d7f5|1186|discoveredAttack
1YsYq|6rk/1R6/p2N4/P1pPp1n1/4Pp1r/2N3n1/1PP3K1/2B3R1 w - -|d6f7 g5f7 b7f7 g3e2|1130|discoveredAttack
1DNsJ|r4rk1/p1p2pp1/2p1b2p/8/8/2qB1Q2/P1P2PPP/R4RK1 b - -|e6d5 d3h7 g8h7 f3c3|1041|discoveredAttack
3hEQE|6k1/1bq4p/4p1p1/3p1p2/3Q1P2/1Pp3P1/P1R4P/7K w - -|c2c3 c7c3 d4c3 d5d4 c3c6 b7c6|1108|discoveredAttack
0Q0Pd|r3r1k1/p2n1pp1/1ppb1q1p/3p3b/3P4/3BPN1P/PPQN1PP1/R4RK1 w - -|c2c6 d6h2 g1h2 f6c6|1199|discoveredAttack
1mrue|3r2k1/pp3rpp/2p1p3/2p1B3/2PnPP2/1P5P/P5P1/3R1RK1 w - -|d1d3 d4e2 g1f2 d8d3|1196|discoveredAttack
0Vjzs|3r2k1/1p5p/6p1/pPq2p2/P2p3P/1P1B1RP1/5P2/5RK1 b - -|c5c3 d3c4 g8f8 f3c3|1002|discoveredAttack
3UG2J|6k1/1p5p/3q2p1/1R1Ppb2/8/5Q1P/1P2B1PK/r7 w - -|b5b7 e5e4 f3g3 a1h1 h2h1 d6g3|1185|discoveredAttack
17eZC|rnbq1rk1/pp3pp1/2p4p/4N3/2PP1p2/3Bn3/P2Q2PP/R1B1R1K1 b - -|d8d4 d3h7 g8h7 d2d4|1128|discoveredAttack
02zyG|r4rk1/ppp3pp/1bnq1p2/1B2p3/2P5/1QP1nN2/PP3PPP/R4RK1 b - -|e3f1 c4c5 g8h8 c5d6|1097|discoveredAttack
3Mlj2|2r5/2r1k1p1/p2p2p1/1pPPpp2/1P6/4KP1P/2R3P1/2R5 b - -|a6a5 c5d6 e7d6 c2c7 c8c7 c1c7|1099|discoveredAttack
2ZqmW|5k2/2p4p/3b2p1/3Q1p2/P4p2/3P1N1P/4qPP1/6K1 w - -|f3g5 e2e1 g1h2 f4f3 d5d6 c7d6|1169|discoveredAttack
3XDjm|8/5k2/pp4N1/3KB3/1P3PP1/6r1/3n4/8 b - -|f7g6 f4f5 g6g5 e5g3|1020|discoveredAttack
25BGj|7k/pp2bp1p/2r2p1B/4P3/3r4/7P/PP2R3/6RK b - -|f6e5 h6g7 h8g8 g7e5|1175|discoveredAttack
04XVt|Rr3r1k/1P5p/1p6/1PbB4/2Pq4/4pPP1/Q3R2P/6K1 w - -|a2b2 d4b2 e2b2 e3e2 g1g2 e2e1q|1171|discoveredAttack
13j2R|r4rk1/ppp1ppbp/2n3p1/3q2B1/3PN3/5Q1P/PPP2PP1/R4RK1 b - -|c6d4 e4f6 e7f6 f3d5|1173|discoveredAttack
2A3v4|1r3rk1/1pq2pbp/p3pnp1/2pPn3/P1P3P1/3B1N1P/1P2Q2K/R1B2R2 w - -|e2e5 f6g4 h3g4 g7e5|1142|discoveredAttack
1drtn|2kr3r/ppp2Qpp/2nb4/8/8/2P1BP2/PP2qP1P/R4RK1 b - -|d8f8 f7e6 c8b8 e3a7 b8a7 e6e2|1322|discoveredAttack
3auaH|2kr3r/ppp2ppp/8/3Pp3/1q1nB3/2R5/PP1Q1PPP/4K2R b K -|f7f5 c3c7 c8c7 d2b4|1333|discoveredAttack
1Ugxo|6k1/p2Q1p1p/6p1/3B2n1/P6q/8/5PP1/6K1 b - -|h4d4 d5f7 g5f7 d7d4|1398|discoveredAttack
19G6t|r4bnr/ppp3p1/2n2k1p/2qP1b1Q/2Bp4/8/PPPN1PPP/R1B2K1R w - -|d5c6 f5d3 c4d3 c5h5|1335|discoveredAttack
0H6E1|r2qk2r/1b2bppp/p3pn2/1pn3B1/3N4/2NB4/PPP2PPP/2RQR1K1 b kq -|d8d4 d3b5 a6b5 d1d4|1374|discoveredAttack
2yMOz|4r1k1/7p/6p1/pQ1P1p2/1bp1qP2/4P3/4R1RP/6K1 w - -|d5d6 e4b1 g1f2 b4e1 e2e1 b1b5|1299|discoveredAttack
06CXU|r7/1b1qR3/pp3kr1/2p2p1Q/2p5/1P6/P4PP1/5RK1 w - -|e7d7 g6g2 g1h1 g2g5 d7b7 g5h5|1351|discoveredAttack
3KHas|5r2/pp3pk1/6p1/8/1P1P2QP/5R2/1P5K/3q4 b - -|f8e8 f3f7 g7f7 g4d1|1397|discoveredAttack
3pcy3|8/5p1k/8/3q1P1Q/8/p7/6PK/8 b - -|h7g7 f5f6 g7f6 h5d5|1281|discoveredAttack
1pEk8|r1bqk2r/pp1nbpp1/2p1p3/2Pp3N/1P1P2n1/P1NBP3/5PP1/R2QK2R b KQkq -|d7f6 h5f6 g4f6 h1h8|1329|discoveredAttack
09ebA|r3r1k1/1ppb1pp1/p3qP1p/2p5/2P1P3/8/PBP1Q1PP/3R1RK1 w - -|f1f5 e6f5 e4f5 e8e2|1386|discoveredAttack
20vN2|r1r3k1/2q3pp/p4p2/QP1p1p2/3P1P2/4P1RP/6PK/R7 b - -|a6b5 a5c7 c8c7 a1a8|1307|discoveredAttack
05Apb|4r3/pp1Q1pk1/2p3p1/8/2pP4/2N1qP2/P1K4R/8 w - -|h2e2 e3d3 c2b2 e8e2|1283|discoveredAttack
18YiW|r2qk2r/ppp2ppp/3b4/8/3n4/5B2/P1P2PPP/R1BQ1RK1 w kq -|d1d4 d6h2 g1h2 d8d4 f1e1 e8f8|1396|discoveredAttack
1kzjS|5r2/4qpk1/5Rp1/p2pP1N1/1p1Pb1P1/1P5P/1Pr2Q2/5RK1 w - -|f2h4 c2g2 g1h1 g2g4 g5e4 g4h4|1298|discoveredAttack
3uCt0|r2qkb1r/1b1pn1pp/p4N2/1p3p2/P3P3/3B4/1PP2PPP/R2QR1K1 b kq -|g7f6 d1h5 e7g6 e4f5|1281|discoveredAttack
2M0i4|7r/p1NkQ3/3p2Pb/2p2bNp/3P3P/q1p5/PrP5/KR2R3 b - -|d7c6 d4d5 c6b7 c7b5|1315|discoveredAttack
1coaj|8/1Q2nkp1/p4p2/2pr3p/4q3/4B2P/P4PP1/2R3K1 w - -|e3c5 d5d1 c1d1 e4b7|1354|discoveredAttack
1ruaE|2r1r3/p5pp/nk6/1p2Np1b/8/BP1N2P1/1P5P/K3R3 b - -|e8e6 e5d7 b6b7 e1e6|1363|discoveredAttack
0QQrD|6rk/R6p/1p1p4/2p5/N2b4/6p1/P4P1P/3R2K1 w - -|g1g2 g3f2 g2f1 g8g1 f1e2 g1d1|1316|discoveredAttack
37TAg|3r2k1/pp1r1pp1/4b1qp/8/3pR3/P2Q1R1P/1P2NPP1/6K1 b - -|e6f5 f3f5 g6f5 e4e8 d8e8 d3f5|1379|discoveredAttack
0YTZr|r2qkb1r/pp2pppb/2p4p/7P/2BPnBP1/5Q2/PPP2P2/R3K1NR b KQkq -|d8d4 c4f7 e8f7 f4e5 e4f6 e5d4|1562|discoveredAttack
34FKg|3r2k1/4bpp1/R6p/1p1qB3/3P4/8/PP1Q1PPP/6K1 w - -|h2h3 d5e5 d4e5 d8d2|1561|discoveredAttack
2g3kn|r4rk1/pp3ppp/3b4/3Qnq2/4nB2/2P5/PP2NPPP/RN3RK1 w - -|b1d2 e5f3 g2f3 f5d5|1440|discoveredAttack
0PoqB|3r4/5kp1/p4P1p/1p2p2P/1P2q2b/P4R1P/2P3QK/8 b - -|h4f6 f3f6 f7f6 g2e4|1441|discoveredAttack
0aOi9|r1bq1r2/pp3ppk/2n1pb2/6N1/5P1P/2p5/PP4P1/R1BQK2R b KQ -|f6g5 h4g5 h7g8 d1h5|1505|discoveredAttack
481Jl|r1br2k1/pp2n1bp/1q2p1pB/2p5/3nP3/P1N2N2/1PPQBPP1/R3K2R w KQ -|h6g7 d4f3 e2f3 d8d2|1505|discoveredAttack
3Ue4V|1r2brk1/2p2p1p/p5pQ/2p1q3/2Pn4/P5P1/1B4BP/1R1R3K b - -|e5g7 h6g7 g8g7 b2d4 c5d4 b1b8|1488|discoveredAttack
3y38h|r6r/2knp2P/4Qb2/3Pp3/Pp3P2/3R4/q1P1K1P1/8 b - -|a2c4 d5d6 e7d6 e6c4|1513|discoveredAttack
2kUwK|8/pp3p1p/5k2/8/5PQ1/4q1P1/6KP/8 b - -|a7a5 g4g5 f6e6 f4f5 e6e5 g5e3|1495|discoveredAttack
1SZSt|2kr1b1r/ppp1pppp/5n2/q4n2/3P4/2NBBP2/PPPQ1P1P/2KR3R b - -|f5d4 e3d4 d8d4 d3f5 a5f5 d2d4|1522|discoveredAttack
033xz|rn2k2r/pp2qppp/2p2n2/2b2p2/2BP4/5N2/PPPK1PPP/R1BQ3R w kq -|d4c5 f6e4 d2e1 e4c3|1458|discoveredAttack
2i8rH|2r2rk1/4qppp/p1n1p3/3pP3/3P3N/3Q3R/PP4PP/5RK1 b - -|c6b4 d3h7 g8h7 h4f5 h7g6 f5e7|1584|discoveredAttack
2zVnD|3r4/4k2p/2p1p1p1/1pPnPp2/pB3P2/P2R2P1/6KP/3B4 w - -|b4d2 d5f4 d2f4 d8d3|1532|discoveredAttack
0dF4P|r3k2b/4pp2/p1ppb3/q3n1p1/4P3/2N2PB1/PPPQ2P1/2KR1B2 w q -|d2g5 e5d3 d1d3 a5g5|1596|discoveredAttack
12kvP|7R/3k4/1p3p1b/pNp1pP2/PnP4r/1P1p4/3P4/3K2R1 w - -|d1c1 h6d2 c1d2 h4h8|1513|discoveredAttack
2kR6e|8/3k4/2pP1p2/p2Kpr2/8/8/PPR2P2/8 w - -|c2c6 e5e4 d5e4 f5e5 e4f4 d7c6|1485|discoveredAttack
2t2az|r2qk1nr/p1p2ppp/1pnb4/1B1b4/8/1QP1PP2/PP4PP/RNB1K1NR w KQkq -|b3d5 d6g3 h2g3 d8d5|1500|discoveredAttack
2J9dE|r1b2rk1/6p1/p4p2/1pq1P3/2n5/1Q1BBP2/P1P3PP/3R3K b - -|c5e3 d3c4 b5c4 b3e3|1533|discoveredAttack
0HkMf|1k2r2r/ppq1b3/4p1pp/5p2/3RPP2/4Q1N1/PP4PP/2R3K1 b - -|e7c5 c1c5 c7c5 d4d8 e8d8 e3c5|1407|discoveredAttack
0Vd5r|6k1/6p1/1p1N3p/p3Qp2/P3p3/1P1nPqP1/5P1P/6K1 w - -|e5f5 f3d1 g1g2 d3e1 g2h3 d1d6|1563|discoveredAttack
40ypb|8/p1p1k3/2p3r1/P1P2p2/N3pP1p/P2pP1Pq/5KRP/R2Q4 w - -|d1h5 h4g3 g2g3 h3h5|1455|discoveredAttack
397L6|r2qk2r/ppp1nppp/3p4/3B4/3P2b1/B4N2/P3QPPP/4R1K1 b kq -|c7c6 d5f7 e8f7 f3g5 f7g8 e2g4|1661|discoveredAttack
4313G|2krr3/ppp2pBp/2nbb3/5p2/8/8/PPP1QPPP/2KR3R w - -|g7f6 d6f4 c1b1 e6a2 b1a2 e8e2|1644|discoveredAttack
20sRE|r4rk1/p2nnpb1/4p1p1/2p1P3/1q1p1PP1/1PNQ4/P1P1BB2/2KR3R b - -|b4c3 d3c3 d4c3 d1d7|1605|discoveredAttack
1FZT6|r4k2/1p3pb1/pB1p1q1n/4n2p/2R4P/3B1P2/PP1Q4/1K2R3 w - -|b6d4 e5c4 d3c4 f6d4 d2d4 g7d4|1655|discoveredAttack
1VfeF|8/pQb1r1kp/6p1/2P1q3/8/5R1P/PP4P1/5RK1 w - -|b7a7 e5h2 g1f2 c7g3 f3g3 e7a7|1624|discoveredAttack
29EJT|8/5k2/5p2/2B5/8/2P2qpp/PP3P2/5QK1 w - -|f1h3 g3f2 c5f2 f3h3|1648|discoveredAttack
1p8mH|1r4k1/1r1q2p1/2p1p3/p1Qp1P1p/P2Pp1nP/1pP1P1PN/1P2R3/1K3R2 b - -|b8f8 c5f8 g8f8 f5e6 f8g8 e6d7|1662|discoveredAttack
3edIT|r2R4/6pk/4N1bp/p3p2q/7P/Q4rP1/1PP5/K2R4 w - -|e6f8 f3f8 a3f8 h5d1 d8d1 a8f8|1662|discoveredAttack
47I0h|2bqk1nr/1p1p1pbp/6p1/1p2N3/1p2P3/8/2PP1PPP/BN1QR1K1 b k -|d7d6 e5c6 b7c6 a1g7|1766|discoveredAttack
43XcT|1k3r1r/pp2p3/8/2PpR2p/8/2P3Q1/PP4PP/5qNK b - -|h8g8 e5g5 b8c8 g5g8 f8g8 g3g8|1750|discoveredAttack
1TRaC|r5k1/pppn1ppp/7r/8/5N1q/1P2PBb1/PBPP2Q1/R4RK1 w - -|f3b7 g3h2 g1h1 h2f4|1687|discoveredAttack
3tj0V|2r1k3/2r1bp2/3p2p1/2nPp1P1/1p2P3/pP2BP2/P1R1K3/2R2N2 w - -|f1d2 c5b3 d2b3 c7c2|1732|discoveredAttack
0di7r|1k6/pp3ppp/1p3n2/3P4/3n4/1BN3P1/PP1q1PKP/R2Qr3 b - -|d4f3 d1d2 f3d2 a1e1|1724|discoveredAttack
2uCRG|r1b2k1r/ppp3p1/2n5/6Q1/4P3/2P5/PP3KPq/RN3R2 b - -|h2h4 g5h4 h8h4 f2g3 f8e7 g3h4|1774|discoveredAttack
1d975|6k1/6pp/p1bN4/8/8/4BP1P/PPKR2nr/8 w - -|e3g1 g2e1 c2d1 h2d2 d1d2 e1f3|1672|discoveredAttack
2SLyy|8/p1pQ3p/3b1p1k/8/3q2P1/4R2P/P4P2/6K1 w - -|h3h4 d6h2 g1h2 d4d7|1672|discoveredAttack
3oJVf|6n1/5Rpk/6pp/4B3/p7/3q3P/6P1/3b1NK1 b - -|d3e4 f7g7 h7h8 g7e7 e4e5 e7e5|1696|discoveredAttack
40yCy|r5r1/p1pk1p1p/2pqbQ2/3p4/2P5/3P4/PP3PPP/RN3RK1 w - -|b1c3 g8g2 g1g2 e6h3 g2h3 d6f6|1722|discoveredAttack
1c8u7|rn3rk1/p1p2ppp/1p1bp3/5b2/2PPp3/P3P1Pq/1PQNBP1P/R1B2RK1 w - -|f2f4 e4f3 e2f3 f5c2|1655|discoveredAttack
1g9Vz|5r1k/7p/1p3p2/2qpR3/p7/P1P3Q1/1P4PP/5RK1 w - -|g3f2 f6e5 f2c5 f8f1 g1f1 b6c5|1743|discoveredAttack
3f0zG|r1b3k1/pp3pp1/4p2p/8/2B2rP1/2N5/PP2QbP1/R4K2 w - -|e2e5 f2g3 e5f4 g3f4|1643|discoveredAttack`
