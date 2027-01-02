    const DP = { X0: 13.6, X1: 39, Z0: -33.9, Z1: -22.9, PT: 3.4, N: 6, G: 0.12, H: 2.45, DW: 2.9, EAVE: 3.36, RIDGE: 4.2, LANE: -40.2, OUT: -19, YARD: [7.25, 43.4, -42, -15],
      NAME: ['XE BỒN', 'TRA NẠP', 'GPU', 'HÀNH LÝ', 'XE NÂNG', 'XE ĐẨY LÙI'] };
    DP.XB = Array.from({ length: DP.N }, (_, i) => DP.X0 + DP.PT * (i + 0.5)); DP.XL = [...Array.from({ length: DP.N + 1 }, (_, i) => DP.X0 + DP.PT * i), DP.X1]; DP.WX = (DP.XL[DP.N] + DP.X1) / 2; DP.ZM = (DP.Z0 + DP.Z1) / 2;
    const inDepotYard = (x, z) => x >= DP.YARD[0] - 0.01 && x <= DP.YARD[1] + 0.01 && z >= DP.YARD[2] - 0.01 && z <= DP.YARD[3] + 0.01;

    const SP = { XB: [5.9, 7.75, 9.6, 11.45], NOSE: -35.9, Z1: -31.2, W: 1.85, NAME: ['SUẤT ĂN', 'BĂNG TẢI', 'NƯỚC SẠCH', 'VỆ SINH'] };
