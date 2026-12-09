// kiem_chung.js - danh sách lệnh kiểm chứng cho việc "nhận đúng tên thành viên khi gõ báo cáo riêng".
// Chạy trong thư mục S1:  node kiem_chung.js [duong/dan/repo]   (mặc định ./todo-s1)
'use strict';
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const checks = [
  {
    ten: 'npm test vẫn qua: ít nhất 4 test, 0 lỗi',
    lenh: 'npm test',
    dat: kq => {
      const t = demTest(kq.ra);
      return kq.ma === 0 && t.tests >= 4 && t.fail === 0 && t.pass === t.tests;
    },
  },
  {
    ten: 'Lệnh cũ: báo cáo chung ngày 2026-12-11',
    lenh: 'node src/app.js 2026-12-11',
    dat: kq => kq.ma === 0 && kq.out.includes('Tổng số việc: 7')
      && kq.out.includes('Quá hạn: 4') && kq.out.includes('- Chuẩn bị demo · Bình · 14/12'),
  },
  {
    ten: 'Lệnh cũ: báo cáo riêng của Nam',
    lenh: 'node src/app.js 2026-12-11 Nam',
    dat: kq => kq.ma === 0 && kq.out.includes('Báo cáo tuần của Nam đến')
      && kq.out.includes('- Gửi báo cáo tuần · Nam · 09/12'),
  },
  {
    ten: 'Tên viết thường: nam',
    lenh: 'node src/app.js 2026-12-11 nam',
    dat: kq => kq.ma === 0 && kq.out.includes('Báo cáo tuần của Nam đến')
      && kq.out.includes('- Gửi báo cáo tuần · Nam · 09/12') && !kq.out.includes('Không có ai tên'),
  },
  {
    ten: 'Tên có khoảng trắng thừa: "  ha  "',
    lenh: 'node src/app.js 2026-12-11 "  ha  "',
    dat: kq => kq.ma === 0 && kq.out.includes('Báo cáo tuần của Hà đến') && !kq.out.includes('Không có ai tên'),
  },
  {
    ten: 'Tên không dấu: Binh',
    lenh: 'node src/app.js 2026-12-11 Binh',
    dat: kq => kq.ma === 0 && kq.out.includes('Báo cáo tuần của Bình đến')
      && kq.out.includes('- Chuẩn bị demo · Bình · 14/12'),
  },
  {
    ten: 'Tên không có trong nhóm vẫn báo như cũ: Tú',
    lenh: 'node src/app.js 2026-12-11 Tú',
    dat: kq => kq.ma === 0 && kq.out.includes('Không có ai tên Tú trong nhóm'),
  },
];

function demTest(ra) {
  const so = ten => {
    const m = ra.match(new RegExp(`^\\s*(?:#|ℹ)\\s*${ten}\\s+(\\d+)`, 'm'));
    return m ? Number(m[1]) : null;
  };
  return { tests: so('tests'), pass: so('pass'), fail: so('fail') };
}

function chay(lenh, cwd) {
  const r = spawnSync(lenh, {
    cwd, shell: true, encoding: 'utf8', timeout: 120000,
    env: { ...process.env, NO_COLOR: '1', FORCE_COLOR: '0' },
  });
  const out = String(r.stdout || '');
  return { ma: r.status, out, ra: out + String(r.stderr || '') };
}

function chayKiemChung(repo, inRa = true) {
  if (!fs.existsSync(repo)) {
    console.log(`Không thấy ${repo}. Chạy lệnh trong thư mục S1 hoặc ghi đường dẫn repo sau lệnh.`);
    process.exitCode = 2;
    return null;
  }
  if (inRa) {
    console.log('Bài S1 - kiểm chứng việc "nhận đúng tên thành viên khi gõ báo cáo riêng"');
    console.log(`Repo: ${repo}`);
  }
  let dat = 0;
  for (const c of checks) {
    const kq = chay(c.lenh, repo);
    const ok = Boolean(c.dat(kq));
    if (ok) dat++;
    if (!inRa) continue;
    console.log((ok ? '  Đạt      ' : '  Chưa đạt ') + c.ten);
    if (!ok) {
      console.log(`             lệnh: ${c.lenh}`);
      const ra = kq.ra.trim().split('\n').slice(0, 8).join('\n             ');
      console.log('             đầu ra: ' + (ra || '(không có)'));
    }
  }
  if (inRa) {
    console.log(`Kết quả: ${dat}/${checks.length} mục đạt`);
    process.exitCode = dat === checks.length ? 0 : 1;
  }
  return { dat, tong: checks.length };
}

if (require.main === module) {
  chayKiemChung(path.resolve(process.argv[2] || path.join(__dirname, 'todo-s1')));
}

module.exports = { checks, chayKiemChung };
