(() => {
  const STORE_KEY = 'javalab-data-v1';
  const ACCOUNTS_KEY = 'javalab-accounts-v1';
  const SESSION_KEY = 'javalab-session-v1';
  const seedExercises = [
    { id: 'hello-java', title: 'Xin chào Java', difficulty: 'Dễ', chapter: 'Chương 1 · Làm quen Java', statement: 'Đọc tên từ đầu vào và in ra lời chào theo mẫu: Xin chao, <ten>!', example: 'Input: An\\nOutput: Xin chao, An!', solution: 'import java.util.Scanner;\\n\\npublic class Main {\\n  public static void main(String[] args) {\\n    Scanner sc = new Scanner(System.in);\\n    String ten = sc.nextLine();\\n    System.out.println(\"Xin chao, \" + ten + \"!\");\\n  }\\n}', tests: [{ input: 'An', expected: 'Xin chao, An!' }, { input: 'Minh Anh', expected: 'Xin chao, Minh Anh!' }, { input: 'Lan', expected: 'Xin chao, Lan!' }, { input: 'Java', expected: 'Xin chao, Java!' }, { input: 'Nguyen Van A', expected: 'Xin chao, Nguyen Van A!' }] },
    { id: 'sum-two', title: 'Tổng hai số nguyên', difficulty: 'Dễ', chapter: 'Chương 1 · Làm quen Java', statement: 'Nhập hai số nguyên a, b và in tổng của chúng. Mỗi số nằm trên một dòng.', example: 'Input: 7\\n5\\nOutput: 12', solution: 'import java.util.Scanner;\\n\\npublic class Main {\\n  public static void main(String[] args) {\\n    Scanner sc = new Scanner(System.in);\\n    int a = sc.nextInt();\\n    int b = sc.nextInt();\\n    System.out.println(a + b);\\n  }\\n}', tests: [{ input: '7\\n5', expected: '12' }, { input: '-3\\n10', expected: '7' }, { input: '0\\n0', expected: '0' }, { input: '-8\\n-2', expected: '-10' }, { input: '100\\n250', expected: '350' }] },
    { id: 'even-odd', title: 'Chẵn hay lẻ', difficulty: 'Trung bình', chapter: 'Chương 2 · Rẽ nhánh và vòng lặp', statement: 'Nhập số nguyên n. In ra Chan nếu n chẵn, ngược lại in Le.', example: 'Input: 8\\nOutput: Chan', solution: 'int n = sc.nextInt();\\nSystem.out.println(n % 2 == 0 ? \"Chan\" : \"Le\");', tests: [{ input: '8', expected: 'Chan' }, { input: '13', expected: 'Le' }, { input: '0', expected: 'Chan' }, { input: '-4', expected: 'Chan' }, { input: '-7', expected: 'Le' }] },
    { id: 'factorial', title: 'Tính giai thừa', difficulty: 'Trung bình', chapter: 'Chương 2 · Rẽ nhánh và vòng lặp', statement: 'Tính n! với n là số nguyên không âm (0 ≤ n ≤ 12).', example: 'Input: 5\\nOutput: 120', solution: 'int n = sc.nextInt();\\nlong giaiThua = 1;\\nfor (int i = 2; i <= n; i++) giaiThua *= i;\\nSystem.out.println(giaiThua);', tests: [{ input: '5', expected: '120' }, { input: '0', expected: '1' }, { input: '1', expected: '1' }, { input: '7', expected: '5040' }, { input: '10', expected: '3628800' }] },
    { id: 'array-max', title: 'Tìm phần tử lớn nhất', difficulty: 'Trung bình', chapter: 'Chương 3 · Mảng và phương thức', statement: 'Nhập n, sau đó nhập n số nguyên. In phần tử lớn nhất.', example: 'Input: 5\\n-2 8 3 1 4\\nOutput: 8', solution: 'int n = sc.nextInt();\\nint max = Integer.MIN_VALUE;\\nfor (int i = 0; i < n; i++) max = Math.max(max, sc.nextInt());\\nSystem.out.println(max);', tests: [{ input: '5\\n-2 8 3 1 4', expected: '8' }, { input: '3\\n-9 -4 -7', expected: '-4' }, { input: '1\\n5', expected: '5' }, { input: '4\\n1 1 1 1', expected: '1' }, { input: '2\\n-10 -20', expected: '-10' }] },
    { id: 'prime-check', title: 'Kiểm tra số nguyên tố', difficulty: 'Khó', chapter: 'Chương 2 · Rẽ nhánh và vòng lặp', statement: 'Nhập n. In YES nếu n là số nguyên tố, ngược lại in NO.', example: 'Input: 17\\nOutput: YES', solution: 'int n = sc.nextInt();\\nboolean prime = n >= 2;\\nfor (int i = 2; i * i <= n; i++) if (n % i == 0) prime = false;\\nSystem.out.println(prime ? \"YES\" : \"NO\");', tests: [{ input: '17', expected: 'YES' }, { input: '1', expected: 'NO' }, { input: '25', expected: 'NO' }, { input: '2', expected: 'YES' }, { input: '0', expected: 'NO' }] },
    { id: 'word-count', title: 'Đếm từ trong câu', difficulty: 'Khó', chapter: 'Chương 3 · Mảng và phương thức', statement: 'Nhập một câu không rỗng. Đếm số từ, các từ được phân tách bởi một hay nhiều khoảng trắng.', example: 'Input: Java is fun\\nOutput: 3', solution: 'String s = sc.nextLine().trim();\\nint count = s.isEmpty() ? 0 : s.split(\"\\\\\\\\s+\").length;\\nSystem.out.println(count);', tests: [{ input: 'Java is fun', expected: '3' }, { input: '  hoc   Java  ', expected: '2' }, { input: 'mot', expected: '1' }, { input: 'lap trinh huong doi tuong', expected: '5' }, { input: 'xin chao Java', expected: '3' }] },
    { id: 'bank-account', title: 'Mô hình tài khoản ngân hàng', difficulty: 'Khó', chapter: 'Chương 4 · Lập trình hướng đối tượng', statement: 'Tạo lớp BankAccount có số dư, nạp tiền và rút tiền (không cho phép số dư âm). In số dư sau giao dịch.', example: 'Input: 1000\\nD 250\\nW 100\\nOutput: 1150', solution: 'class BankAccount {\\n  private int balance;\\n  BankAccount(int balance) { this.balance = balance; }\\n  void deposit(int amount) { if (amount > 0) balance += amount; }\\n  void withdraw(int amount) { if (amount > 0 && amount <= balance) balance -= amount; }\\n  int getBalance() { return balance; }\\n}', tests: [{ input: '1000\\nD 250\\nW 100', expected: '1150' }, { input: '200\\nW 300', expected: '200' }, { input: '0\\nD 50', expected: '50' }, { input: '500\\nW 500', expected: '0' }, { input: '100\\nD 20\\nW 10', expected: '110' }] },
    { id: 'oop-library', title: 'Quản lý thư viện mini', difficulty: 'Nâng cao', chapter: 'Chương 4 · Lập trình hướng đối tượng', statement: 'Thiết kế lớp Book và Library. Hỗ trợ thêm sách, tìm theo mã và đếm số sách còn trong kho. In số lượng sách sau mỗi giao dịch.', example: 'Input: ADD B01\\nADD B02\\nBORROW B01\\nOutput: 1', solution: 'class Book {\\n  private final String id;\\n  private boolean available = true;\\n  Book(String id) { this.id = id; }\\n  String getId() { return id; }\\n  boolean isAvailable() { return available; }\\n  void setAvailable(boolean value) { available = value; }\\n}\\n\\nclass Library {\\n  private final Map<String, Book> books = new HashMap<>();\\n  void add(Book book) { books.put(book.getId(), book); }\\n  boolean borrow(String id) {\\n    Book book = books.get(id);\\n    if (book == null || !book.isAvailable()) return false;\\n    book.setAvailable(false);\\n    return true;\\n  }\\n}', tests: [{ input: 'ADD B01\\nADD B02\\nBORROW B01', expected: '1' }, { input: 'ADD X\\nBORROW Z', expected: '1' }, { input: 'ADD A\\nBORROW A\\nRETURN A', expected: '1' }, { input: 'ADD A\\nADD A', expected: '1' }, { input: 'ADD A\\nBORROW A\\nBORROW A', expected: '0' }] }
  ];
  const chapters = [
    { number: '01', icon: '⌘', title: 'Làm quen với Java', desc: 'Cài đặt, cấu trúc chương trình, kiểu dữ liệu và toán tử.', target: 'hello-java', lessons: ['Java và JDK: JDK gồm trình biên dịch javac và môi trường chạy JVM. Biên dịch bằng javac Main.java, chạy bằng java Main.', 'Cấu trúc chương trình: mã Java được đặt trong class; điểm bắt đầu là public static void main(String[] args). Tên tệp phải trùng tên lớp public.', 'Biến và kiểu dữ liệu: int, long, double, boolean, char; String dùng cho văn bản. Chọn kiểu phù hợp với miền giá trị và khởi tạo biến trước khi sử dụng.', 'Nhập xuất: System.out.println in kèm xuống dòng; Scanner đọc dữ liệu từ System.in. Dùng nextInt cho số và nextLine cho chuỗi.'], exercises: ['hello-java', 'factorial', 'prime-check', 'oop-library'] },
    { number: '02', icon: '⟳', title: 'Rẽ nhánh & vòng lặp', desc: 'Điều kiện, vòng lặp và cách diễn đạt thuật toán.', target: 'prime-check', lessons: ['if / else chọn nhánh dựa trên biểu thức boolean; switch phù hợp khi so sánh một giá trị với nhiều trường hợp.', 'for dùng khi biết trước số lượt lặp; while lặp khi điều kiện còn đúng; do-while luôn thực hiện thân vòng lặp ít nhất một lần.', 'break kết thúc vòng lặp, continue bỏ qua phần còn lại của lượt hiện tại. Tránh vòng lặp vô hạn bằng cách cập nhật trạng thái.', 'Phân tích bài toán trước khi viết code: xác định miền đầu vào, kết quả cần in và các trường hợp biên như 0, số âm hoặc giới hạn lớn nhất.'], exercises: ['sum-two', 'even-odd', 'prime-check', 'oop-library'] },
    { number: '03', icon: '▦', title: 'Mảng & phương thức', desc: 'Tổ chức dữ liệu và chia chương trình thành phần nhỏ.', target: 'array-max', lessons: ['Mảng lưu nhiều giá trị cùng kiểu và có kích thước cố định. Chỉ số bắt đầu từ 0; phần tử cuối có chỉ số length - 1.', 'Duyệt mảng bằng for hoặc for-each. Kiểm tra chỉ số trước khi truy cập để tránh ArrayIndexOutOfBoundsException.', 'Phương thức gồm kiểu trả về, tên, tham số và thân hàm. Tách logic thành phương thức giúp tái sử dụng và kiểm thử dễ hơn.', 'String là bất biến. Các thao tác phổ biến gồm length(), charAt(), equals(), trim() và split(). So sánh chuỗi bằng equals(), không dùng ==.'], exercises: ['sum-two', 'array-max', 'word-count', 'oop-library'] },
    { number: '04', icon: '◇', title: 'Lập trình hướng đối tượng', desc: 'Lớp, đối tượng, đóng gói và thiết kế chương trình.', target: 'bank-account', lessons: ['Lớp là bản thiết kế; đối tượng là một thể hiện của lớp. Trường lưu trạng thái, phương thức mô tả hành vi.', 'Constructor khởi tạo đối tượng và có tên trùng với lớp. Từ khóa this tham chiếu đến đối tượng hiện tại.', 'Đóng gói bảo vệ trạng thái: dùng private cho trường và cung cấp phương thức cần thiết để truy cập hoặc thay đổi dữ liệu.', 'Kế thừa (extends) tái sử dụng hành vi; ghi đè (@Override) cung cấp cách triển khai riêng. Dùng đa hình để lập trình thông qua kiểu trừu tượng.'], exercises: ['hello-java', 'array-max', 'bank-account', 'oop-library'] }
  ];

  const readState = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
      return { exercises: [...seedExercises, ...(Array.isArray(saved.exercises) ? saved.exercises : [])], assignments: Array.isArray(saved.assignments) ? saved.assignments : [], submissions: Array.isArray(saved.submissions) ? saved.submissions : [] };
    } catch (error) {
      console.error('Không thể đọc dữ liệu JavaLab từ LocalStorage.', error);
      return { exercises: [...seedExercises], assignments: [], submissions: [] };
    }
  };
  let state = readState();
  const persist = () => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ exercises: state.exercises.filter(exercise => !seedExercises.some(seed => seed.id === exercise.id)), assignments: state.assignments, submissions: state.submissions }));
    } catch (error) {
      console.error('Không thể lưu dữ liệu JavaLab vào LocalStorage.', error);
      notify('Không lưu được dữ liệu. Kiểm tra dung lượng trình duyệt.');
    }
  };
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const normalize = value => String(value ?? '').replace(/\r\n/g, '\n').trim();
  const $ = selector => document.querySelector(selector);
  let toastTimer;
  let currentUser = null;
  let openAuthDialog = () => {};
  const palettes = [
    { id: 'green', name: 'Xanh lá', main: '#16745c', dark: '#105c49', soft: '#e2f2eb', paper: '#f6f7f5' },
    { id: 'blue', name: 'Xanh dương', main: '#3567b7', dark: '#244b8c', soft: '#e5eefb', paper: '#f5f7fb' },
    { id: 'purple', name: 'Tím mộng mơ', main: '#7754ae', dark: '#563a83', soft: '#eee8f8', paper: '#f8f6fb' },
    { id: 'rose', name: 'Hồng san hô', main: '#b04d68', dark: '#85364c', soft: '#f8e9ed', paper: '#fbf6f7' },
    { id: 'orange', name: 'Cam nắng', main: '#a35b18', dark: '#79400f', soft: '#f8ecdf', paper: '#faf7f3' },
    { id: 'ocean', name: 'Xanh biển', main: '#167b87', dark: '#105b66', soft: '#e2f2f3', paper: '#f4f8f8' }
  ];
  function initThemePicker() {
    const picker = document.createElement('div');
    picker.className = 'theme-picker';
    picker.innerHTML = `<button class="theme-toggle" type="button" aria-expanded="false" aria-controls="themePalette"><span aria-hidden="true">◉</span> Đổi màu</button><div class="theme-popover hidden" id="themePalette" role="group" aria-label="Chọn màu giao diện"><strong>Màu giao diện</strong><p>Chọn bảng màu yêu thích</p><div class="theme-options">${palettes.map(palette => `<button class="theme-swatch" type="button" data-theme="${palette.id}" aria-label="${palette.name}" title="${palette.name}"><span style="--swatch:${palette.main}"></span><small>${palette.name}</small></button>`).join('')}</div></div>`;
    document.body.appendChild(picker);
    const toggle = picker.querySelector('.theme-toggle');
    const popover = picker.querySelector('.theme-popover');
    const setTheme = id => {
      const palette = palettes.find(item => item.id === id) || palettes[0];
      const root = document.documentElement;
      root.style.setProperty('--green', palette.main);
      root.style.setProperty('--green-dark', palette.dark);
      root.style.setProperty('--mint', palette.soft);
      root.style.setProperty('--paper', palette.paper);
      root.style.setProperty('--theme-soft', palette.soft);
      picker.querySelectorAll('.theme-swatch').forEach(button => {
        const selected = button.dataset.theme === palette.id;
        button.classList.toggle('selected', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
      try {
        localStorage.setItem('javalab-theme', palette.id);
      } catch (error) {
        console.error('Không thể lưu bảng màu JavaLab.', error);
      }
    };
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      popover.classList.toggle('hidden', expanded);
    });
    picker.querySelectorAll('.theme-swatch').forEach(button => button.addEventListener('click', () => setTheme(button.dataset.theme)));
    document.addEventListener('click', event => {
      if (!picker.contains(event.target)) {
        toggle.setAttribute('aria-expanded', 'false');
        popover.classList.add('hidden');
      }
    });
    let initialTheme = 'green';
    try {
      initialTheme = localStorage.getItem('javalab-theme') || initialTheme;
    } catch (error) {
      console.error('Không thể đọc bảng màu JavaLab.', error);
    }
    setTheme(initialTheme);
  }
  function initProfile() {
    const form = $('#profileForm');
    if (!form) return;
    const defaultProfile = {
      name: 'Trần Nguyễn Hữu Trọng',
      studentId: '241A010318',
      bt25: 'quiz-result.png',
      bt26: 'https://classroom.google.com/c/ODkyODI0MDU4NzI1/a/OTAxNDA3Mjg4MTk2/details',
      bt23: '',
      bt23a: '',
      bt23b: ''
    };
    const fields = {
      name: $('#profileName'),
      studentId: $('#profileId'),
      photo: $('#profilePhoto'),
      bt25: $('#bt25Link'),
      bt26: $('#bt26Link'),
      bt23: $('[data-profile-link="bt23"]'),
      bt23a: $('[data-profile-link="bt23a"]'),
      bt23b: $('[data-profile-link="bt23b"]')
    };
    const status = $('#profileStatus');
    const getProfile = () => {
      try {
        const savedProfile = JSON.parse(localStorage.getItem('javalab-profile') || '{}');
        return { ...defaultProfile, ...savedProfile, name: savedProfile.name || defaultProfile.name, studentId: savedProfile.studentId || defaultProfile.studentId, bt25: defaultProfile.bt25, bt26: savedProfile.bt26 || defaultProfile.bt26 };
      } catch (error) {
        console.error('Không thể đọc hồ sơ JavaLab.', error);
        status.textContent = 'Không thể đọc hồ sơ đã lưu trong trình duyệt.';
        return { ...defaultProfile };
      }
    };
    const safeUrl = value => {
      const url = String(value || '').trim();
      if (!url || /^(javascript|data|vbscript):/i.test(url)) return '';
      try {
        const parsed = new URL(url, window.location.href);
        return ['http:', 'https:', 'file:'].includes(parsed.protocol) ? url : '';
      } catch {
        return '';
      }
    };
    const applyProfile = profile => {
      fields.name.textContent = profile.name || 'Họ và tên của bạn';
      fields.studentId.textContent = profile.studentId || 'Chưa cập nhật';
      form.elements.name.value = profile.name || '';
      form.elements.studentId.value = profile.studentId || '';
      form.elements.photo.value = profile.photo || '';
      form.elements.bt26.value = profile.bt26 || '';
      ['bt23', 'bt23a', 'bt23b'].forEach(key => { form.elements[key].value = profile[key] || ''; });
      const photoUrl = safeUrl(profile.photo);
      fields.photo.replaceChildren();
      if (photoUrl) {
        const image = document.createElement('img');
        image.src = photoUrl;
        image.alt = `Ảnh đại diện ${profile.name || 'sinh viên'}`;
        image.addEventListener('error', () => {
          fields.photo.replaceChildren();
          fields.photo.textContent = 'Không tải được ảnh';
        }, { once: true });
        fields.photo.appendChild(image);
        fields.photo.setAttribute('aria-label', image.alt);
      } else {
        const label = document.createElement('span');
        label.textContent = 'ẢNH';
        const hint = document.createElement('small');
        hint.textContent = 'THÊM ẢNH CỦA BẠN';
        fields.photo.append(label, hint);
        fields.photo.setAttribute('aria-label', 'Chưa thêm ảnh đại diện');
      }
      [['bt25', $('#bt25Label')], ['bt26', $('#bt26Label')], ['bt23', fields.bt23.querySelector('small')], ['bt23a', fields.bt23a.querySelector('small')], ['bt23b', fields.bt23b.querySelector('small')]].forEach(([key, label]) => {
        const link = fields[key];
        const href = safeUrl(profile[key]);
        link.href = href || '#profileEditor';
        label.textContent = href ? (key === 'bt25' ? 'Bấm để xem kết quả · 9,80/10' : 'Mở trang kết quả') : 'Chưa có URL · nhập tại phần hồ sơ';
      });
    };
    applyProfile(getProfile());
    form.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(form);
      const profile = {
        name: String(data.get('name')).trim() || defaultProfile.name,
        studentId: String(data.get('studentId')).trim() || defaultProfile.studentId,
        photo: String(data.get('photo')).trim(),
        bt25: defaultProfile.bt25,
        bt26: String(data.get('bt26')).trim() || defaultProfile.bt26,
        bt23: String(data.get('bt23')).trim(),
        bt23a: String(data.get('bt23a')).trim(),
        bt23b: String(data.get('bt23b')).trim()
      };
      if (profile.photo && !safeUrl(profile.photo)) {
        status.textContent = 'Đường dẫn ảnh phải là URL http(s) hoặc đường dẫn tệp tương đối hợp lệ.';
        return;
      }
      const invalidLink = ['bt26', 'bt23', 'bt23a', 'bt23b'].find(key => profile[key] && !safeUrl(profile[key]));
      if (invalidLink) { status.textContent = `Liên kết ${invalidLink.toUpperCase()} phải là URL http(s) hợp lệ.`; return; }
      try {
        localStorage.setItem('javalab-profile', JSON.stringify(profile));
      } catch (error) {
        console.error('Không thể lưu hồ sơ JavaLab.', error);
        status.textContent = 'Không lưu được hồ sơ. Hãy kiểm tra dung lượng lưu trữ của trình duyệt.';
        return;
      }
      applyProfile(profile);
      status.textContent = 'Đã lưu hồ sơ trên trình duyệt này.';
    });
    [['bt25', fields.bt25], ['bt26', fields.bt26], ['bt23', fields.bt23], ['bt23a', fields.bt23a], ['bt23b', fields.bt23b]].forEach(([key, link]) => link.addEventListener('click', event => {
      if (safeUrl(getProfile()[key])) return;
      event.preventDefault();
      status.textContent = `Chưa có URL kết quả ${key.toUpperCase()}. Hãy nhập URL vào biểu mẫu để bật liên kết.`;
      form.elements[key].focus();
    }));
  }
  function notify(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }
  function readAccounts() {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return [];
    const accounts = JSON.parse(raw);
    if (!Array.isArray(accounts)) throw new Error('Dữ liệu tài khoản không hợp lệ.');
    return accounts;
  }
  function toHex(bytes) {
    return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
  }
  async function hashPassword(password, saltHex) {
    if (!window.crypto || !window.crypto.subtle) throw new Error('Trình duyệt không hỗ trợ mã hóa mật khẩu. Hãy mở website qua HTTPS hoặc localhost.');
    const salt = Uint8Array.from(saltHex.match(/.{2}/g), byte => parseInt(byte, 16));
    const key = await window.crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
    const derived = await window.crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 120000, hash: 'SHA-256' }, key, 256);
    return toHex(new Uint8Array(derived));
  }
  function initAuth() {
    try {
      const savedSession = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
      if (savedSession && typeof savedSession.email === 'string') {
        const account = readAccounts().find(item => item.email === savedSession.email);
        if (account && account.role === savedSession.role) currentUser = account;
      }
    } catch (error) {
      console.error('Không thể khôi phục phiên đăng nhập JavaLab.', error);
    }

    const overlay = document.createElement('div');
    overlay.className = 'auth-overlay hidden';
    overlay.innerHTML = `<section class="auth-dialog" role="dialog" aria-modal="true" aria-labelledby="authTitle"><button class="auth-close" type="button" aria-label="Đóng">×</button><div class="eyebrow"><span class="eyebrow-dot"></span> TÀI KHOẢN JAVALAB</div><h2 id="authTitle">Chào mừng bạn</h2><p class="auth-intro">Đăng nhập để vào đúng không gian học tập theo vai trò.</p><div class="auth-session hidden" id="authSession"></div><div class="auth-tabs" role="tablist"><button type="button" class="auth-tab active" data-auth-mode="login">Đăng nhập</button><button type="button" class="auth-tab" data-auth-mode="register">Đăng ký</button></div><form id="authForm" class="auth-form"><label class="auth-register-field hidden">Họ và tên<input name="fullName" maxlength="100" placeholder="Tên hiển thị"></label><label>Email<input name="email" type="email" required autocomplete="username" placeholder="ban@example.com"></label><label>Mật khẩu<input name="password" type="password" required minlength="8" autocomplete="current-password" placeholder="Ít nhất 8 ký tự"></label><label class="auth-register-field hidden">Vai trò<select name="role"><option value="student">Sinh viên</option><option value="teacher">Giáo viên</option></select></label><label class="auth-register-field auth-student-field hidden">Mã số sinh viên<input name="studentId" maxlength="40" placeholder="Ví dụ: 241A010318"></label><button class="button button-primary auth-submit" type="submit">Đăng nhập <span>→</span></button></form><p id="authMessage" class="auth-message" role="status" aria-live="polite"></p><p class="auth-warning">Bản demo tĩnh: tài khoản chỉ lưu trên trình duyệt này. Không dùng cho dữ liệu nhạy cảm hoặc bảo mật thực tế.</p></section>`;
    document.body.appendChild(overlay);
    const form = $('#authForm');
    const message = $('#authMessage');
    const nameField = form.elements.fullName;
    const roleField = form.elements.role;
    const studentIdField = form.elements.studentId;
    let mode = 'login';

    function updateAccountButton() {
      document.querySelectorAll('[data-auth-open]').forEach(button => {
        button.textContent = currentUser ? `${currentUser.name} · ${currentUser.role === 'teacher' ? 'Giáo viên' : 'Sinh viên'}` : 'Đăng nhập';
        button.setAttribute('aria-label', currentUser ? `Tài khoản ${currentUser.name}, ${currentUser.role === 'teacher' ? 'Giáo viên' : 'Sinh viên'}` : 'Đăng nhập hoặc đăng ký');
        button.classList.toggle('is-signed-in', Boolean(currentUser));
      });
    }
    function setMode(nextMode) {
      mode = nextMode;
      overlay.querySelectorAll('.auth-tab').forEach(button => button.classList.toggle('active', button.dataset.authMode === mode));
      overlay.querySelectorAll('.auth-register-field').forEach(field => field.classList.toggle('hidden', mode !== 'register'));
      nameField.required = mode === 'register';
      roleField.required = mode === 'register';
      studentIdField.required = mode === 'register' && roleField.value === 'student';
      $('.auth-student-field').classList.toggle('hidden', mode !== 'register' || roleField.value !== 'student');
      form.elements.password.autocomplete = mode === 'register' ? 'new-password' : 'current-password';
      $('.auth-submit').innerHTML = `${mode === 'register' ? 'Tạo tài khoản' : 'Đăng nhập'} <span>→</span>`;
      $('#authTitle').textContent = mode === 'register' ? 'Tạo tài khoản' : 'Chào mừng bạn';
      $('.auth-intro').textContent = mode === 'register' ? 'Chọn vai trò và tạo tài khoản trên trình duyệt này.' : 'Đăng nhập để vào đúng không gian học tập theo vai trò.';
      message.textContent = '';
    }
    function openAuth(nextMode) {
      overlay.classList.remove('hidden');
      overlay.querySelector('#authSession').classList.toggle('hidden', !currentUser);
      if (currentUser) {
        $('#authSession').innerHTML = `<strong>Đang đăng nhập: ${escapeHtml(currentUser.name)}</strong><span>${currentUser.role === 'teacher' ? 'Giáo viên' : 'Sinh viên'}${currentUser.studentId ? ` · MSSV ${escapeHtml(currentUser.studentId)}` : ''}</span><button type="button" class="mini-button danger" data-auth-logout>Đăng xuất</button>`;
        overlay.querySelector('[data-auth-logout]').addEventListener('click', () => {
          localStorage.removeItem(SESSION_KEY);
          currentUser = null;
          updateAccountButton();
          overlay.classList.add('hidden');
          document.dispatchEvent(new CustomEvent('javalab-auth-change'));
        });
        form.classList.add('hidden');
        overlay.querySelector('.auth-tabs').classList.add('hidden');
        message.textContent = 'Đăng xuất để đổi tài khoản hoặc đăng ký tài khoản khác.';
      } else {
        form.classList.remove('hidden');
        overlay.querySelector('.auth-tabs').classList.remove('hidden');
        setMode(nextMode || mode);
        form.elements.email.focus();
      }
    }
    document.querySelectorAll('[data-auth-open]').forEach(button => button.addEventListener('click', () => openAuth('login')));
    overlay.querySelector('.auth-close').addEventListener('click', () => overlay.classList.add('hidden'));
    overlay.addEventListener('click', event => { if (event.target === overlay) overlay.classList.add('hidden'); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') overlay.classList.add('hidden'); });
    overlay.querySelectorAll('[data-auth-mode]').forEach(button => button.addEventListener('click', () => setMode(button.dataset.authMode)));
    roleField.addEventListener('change', () => setMode(mode));
    form.addEventListener('submit', async event => {
      event.preventDefault();
      message.textContent = 'Đang xử lý...';
      const data = new FormData(form);
      const email = String(data.get('email')).trim().toLowerCase();
      const password = String(data.get('password'));
      try {
        const accounts = readAccounts();
        if (mode === 'register') {
          const role = String(data.get('role'));
          if (!['student', 'teacher'].includes(role)) throw new Error('Hãy chọn vai trò hợp lệ.');
          if (accounts.some(account => account.email === email)) throw new Error('Email này đã có tài khoản. Hãy đăng nhập.');
          const salt = toHex(window.crypto.getRandomValues(new Uint8Array(16)));
          const account = {
            name: String(data.get('fullName')).trim(),
            studentId: role === 'student' ? String(data.get('studentId')).trim() : '',
            email,
            role,
            salt,
            passwordHash: await hashPassword(password, salt)
          };
          if (!account.name || (role === 'student' && !account.studentId)) throw new Error('Hãy nhập họ tên và MSSV cho tài khoản sinh viên.');
          accounts.push(account);
          localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
          currentUser = account;
        } else {
          const account = accounts.find(item => item.email === email);
          if (!account || await hashPassword(password, account.salt) !== account.passwordHash) throw new Error('Email hoặc mật khẩu chưa chính xác.');
          currentUser = account;
        }
        localStorage.setItem(SESSION_KEY, JSON.stringify({ email: currentUser.email, role: currentUser.role }));
        updateAccountButton();
        overlay.classList.add('hidden');
        document.dispatchEvent(new CustomEvent('javalab-auth-change'));
      } catch (error) {
        console.error('Không thể hoàn tất thao tác tài khoản JavaLab.', error);
        message.textContent = error instanceof Error ? error.message : 'Không thể hoàn tất thao tác. Vui lòng thử lại.';
      }
    });
    updateAccountButton();
    openAuthDialog = openAuth;
    return { openAuth };
  }
  function exerciseById(id) { return state.exercises.find(exercise => exercise.id === id); }
  function difficultyClass(difficulty) { return difficulty === 'Nâng cao' ? 'advanced' : difficulty === 'Khó' ? 'hard' : difficulty === 'Trung bình' ? 'medium' : ''; }

  function renderChapters() {
    const grid = $('#chapterGrid');
    if (!grid) return;
    grid.innerHTML = chapters.map(chapter => `<article class="chapter-card"><span class="chapter-number">CHƯƠNG ${chapter.number}</span><span class="chapter-icon">${chapter.icon}</span><h3>${chapter.title}</h3><p>${chapter.desc}</p><a href="#lesson-${chapter.number}">Xem bài giảng <span>→</span></a></article>`).join('');
    const section = document.querySelector('.curriculum');
    if (!section) return;
    const lessons = document.createElement('div');
    lessons.className = 'lesson-grid';
    lessons.innerHTML = chapters.map(chapter => `<article class="lesson-card" id="lesson-${chapter.number}"><div class="lesson-heading"><span class="chapter-number">CHƯƠNG ${chapter.number}</span><span class="lesson-count">${chapter.lessons.length} bài học · 4 bài tập</span></div><h3>${chapter.title}</h3><ol>${chapter.lessons.map(lesson => `<li>${escapeHtml(lesson)}</li>`).join('')}</ol><div class="lesson-exercises"><strong>Bài tập theo mức độ</strong>${chapter.exercises.map(id => { const exercise = exerciseById(id); return `<a href="practice.html"><span class="difficulty ${difficultyClass(exercise.difficulty)}">${escapeHtml(exercise.difficulty)}</span>${escapeHtml(exercise.title)} <span class="exercise-arrow">→</span></a>`; }).join('')}</div>${chapter.exercises.map(id => { const exercise = exerciseById(id); return `<details class="solution-details"><summary>Lời giải: ${escapeHtml(exercise.title)}</summary><pre>${escapeHtml(exercise.solution)}</pre></details>`; }).join('')}</article>`).join('');
    section.appendChild(lessons);
  }

  function initPractice() {
    if (!$('#studentPanel')) return;
    const teacherPanel = $('#teacherPanel');
    const studentPanel = $('#studentPanel');
    function renderChoices() {
      $('#availableCount').textContent = String(state.exercises.length);
      const exam = document.querySelector('input[name="mode"]:checked')?.value === 'exam';
      $('#selectionHint').textContent = exam ? 'Chọn từ 2 đến 3 bài' : 'Chọn 1 bài';
      $('#exerciseChoices').innerHTML = state.exercises.map(exercise => `<label class="exercise-choice"><input type="checkbox" name="selectedExercise" value="${escapeHtml(exercise.id)}"><span><strong>${escapeHtml(exercise.title)}</strong><small>${escapeHtml(exercise.chapter || 'Bài tập tự tạo')}</small></span><span class="difficulty ${difficultyClass(exercise.difficulty)}">${escapeHtml(exercise.difficulty)}</span></label>`).join('');
      $('#exerciseChoices').querySelectorAll('input').forEach(input => input.addEventListener('change', () => {
        const max = exam ? 3 : 1;
        const checked = [...$('#exerciseChoices').querySelectorAll('input:checked')];
        if (checked.length > max) { input.checked = false; notify(exam ? 'Mỗi đề thi chọn tối đa 3 bài.' : 'Phần kiểm tra chỉ chọn 1 bài.'); }
        $('#exerciseChoices').querySelectorAll('.exercise-choice').forEach(label => label.classList.toggle('selected', label.querySelector('input').checked));
      }));
    }
    function renderTeacherExercises() {
      $('#teacherExercises').innerHTML = `<div class="teacher-heading"><div><h2>Ngân hàng bài tập</h2><p>${state.exercises.length} bài tập, bao gồm các bài mẫu và bài do bạn tạo.</p></div><div><button class="mini-button" type="button" data-save-exam>☑ Tạo đề thi (2–3 bài)</button><button class="button button-primary" type="button" data-open-create>＋ Tạo bài tập</button></div></div>${state.exercises.length ? `<div class="table-scroll"><table class="teacher-table"><thead><tr><th>CHỌN</th><th>TÊN BÀI TẬP</th><th>MỨC ĐỘ</th><th>BỘ TEST</th><th>THAO TÁC</th></tr></thead><tbody>${state.exercises.map(exercise => `<tr><td><input type="checkbox" aria-label="Chọn ${escapeHtml(exercise.title)} để đưa vào đề thi" data-exam-selection value="${escapeHtml(exercise.id)}"></td><td>${escapeHtml(exercise.title)}</td><td><span class="difficulty ${difficultyClass(exercise.difficulty)}">${escapeHtml(exercise.difficulty)}</span></td><td>${exercise.tests.length} test</td><td><button class="mini-button" type="button" data-save-assignment="${escapeHtml(exercise.id)}">Lưu đề</button>${seedExercises.some(seed => seed.id === exercise.id) ? '<span class="assignment-meta">Mẫu</span>' : `<button class="mini-button danger" type="button" data-delete-exercise="${escapeHtml(exercise.id)}">Xóa</button>`}</td></tr>`).join('')}</tbody></table></div>` : '<div class="empty-state">Chưa có bài tập nào.</div>'}`;
      $('#teacherExercises').querySelector('[data-open-create]').addEventListener('click', () => showTeacherView('create'));
      $('#teacherExercises').querySelector('[data-save-exam]').addEventListener('click', () => {
        const ids = [...$('#teacherExercises').querySelectorAll('[data-exam-selection]:checked')].map(input => input.value);
        if (ids.length < 2 || ids.length > 3) { notify('Chọn 2 hoặc 3 bài tập để tạo đề thi.'); return; }
        saveAssignment(ids);
      });
      $('#teacherExercises').querySelectorAll('[data-save-assignment]').forEach(button => button.addEventListener('click', () => saveAssignment([button.dataset.saveAssignment])));
      $('#teacherExercises').querySelectorAll('[data-delete-exercise]').forEach(button => button.addEventListener('click', () => deleteExercise(button.dataset.deleteExercise)));
    }
    function renderCreateForm() {
      $('#teacherCreate').innerHTML = `<div class="teacher-heading"><div><h2>Tạo bài tập mới</h2><p>Thêm đề bài và các bộ test dùng để chấm điểm.</p></div></div><form id="createExerciseForm" class="teacher-form"><div class="form-row"><label>Tên bài tập<input name="title" required maxlength="100" placeholder="Ví dụ: Tính tổng mảng"></label><label>Mức độ<select name="difficulty"><option>Dễ</option><option>Trung bình</option><option>Khó</option><option>Nâng cao</option></select></label></div><label>Chương học<input name="chapter" maxlength="100" placeholder="Ví dụ: Chương 2 · Vòng lặp"></label><label>Đề bài<textarea name="statement" required placeholder="Mô tả yêu cầu, định dạng đầu vào và đầu ra"></textarea></label><label>Ví dụ<input name="example" placeholder="Input: ... | Output: ..."></label><label>Lời giải tham khảo<textarea name="solution" placeholder="Mã Java tham khảo (tùy chọn)"></textarea></label><label>Bộ test<input name="tests" required placeholder="mỗi dòng: đầu vào => đầu ra mong đợi"><span class="test-format">Mỗi dòng là một test, định dạng <code>đầu vào =&gt; đầu ra mong đợi</code>. Dùng dấu \\n để biểu diễn xuống dòng trong đầu vào/đầu ra.</span></label><button class="button button-primary" type="submit">Lưu bài tập <span>→</span></button></form>`;
      $('#createExerciseForm').addEventListener('submit', event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const tests = String(form.get('tests')).split(/\r?\n/).map(line => {
          const separator = line.indexOf('=>');
          if (separator < 0) return null;
          return { input: line.slice(0, separator).trim().replace(/\\n/g, '\n'), expected: line.slice(separator + 2).trim().replace(/\\n/g, '\n') };
        });
        if (tests.some(test => !test)) { notify('Mỗi test cần có định dạng đầu vào => đầu ra.'); return; }
        const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        state.exercises.push({ id, title: form.get('title'), difficulty: form.get('difficulty'), chapter: form.get('chapter') || 'Bài tập do giáo viên tạo', statement: form.get('statement'), example: form.get('example') || '', solution: form.get('solution') || '', tests });
        persist();
        renderChoices();
        renderTeacherExercises();
        renderTeacherAssignments();
        event.currentTarget.reset();
        showTeacherView('exercises');
        notify('Đã lưu bài tập vào ngân hàng.');
      });
    }
    function saveAssignment(ids) {
      if (ids.length < 1 || ids.length > 3) { notify('Đề cần có từ 1 đến 3 bài tập.'); return; }
      const type = ids.length === 1 ? 'Kiểm tra' : 'Thi';
      state.assignments.unshift({ id: `set-${Date.now()}`, title: `${type} · ${new Date().toLocaleDateString('vi-VN')}`, type, exerciseIds: ids, createdAt: new Date().toISOString() });
      persist();
      renderTeacherAssignments();
      notify('Đã lưu đề. Sinh viên có thể chọn bài trong danh sách.');
    }
    function renderTeacherAssignments() {
      $('#teacherAssignments').innerHTML = `<div class="teacher-heading"><div><h2>Đề đã lưu</h2><p>Tạo đề nhanh từ ngân hàng bài tập.</p></div></div>${state.assignments.length ? state.assignments.map(assignment => `<article class="assignment-card"><strong>${escapeHtml(assignment.title)}</strong><p>${assignment.exerciseIds.map(id => escapeHtml(exerciseById(id)?.title || 'Bài tập đã xóa')).join(' · ')}</p><span class="assignment-meta">${escapeHtml(assignment.type)} · ${new Date(assignment.createdAt).toLocaleString('vi-VN')}</span><button class="mini-button danger" type="button" data-delete-assignment="${escapeHtml(assignment.id)}">Xóa đề</button></article>`).join('') : '<div class="empty-state">Chưa có đề được lưu. Trong Ngân hàng bài tập, chọn “Lưu đề” để tạo đề kiểm tra hoặc thi.</div>'}<div class="teacher-heading" style="margin-top:26px"><div><h2>Kết quả sinh viên</h2><p>Điểm được tính theo số test đúng × 2 điểm.</p></div></div>${state.submissions.length ? state.submissions.map(submission => `<article class="history-card"><strong>${escapeHtml(submission.name)} · ${escapeHtml(submission.studentId)}</strong><p>${escapeHtml(submission.type)} · ${submission.correct}/${submission.total} test đúng · ${escapeHtml(submission.date)}</p><span class="assignment-meta">Điểm: ${submission.score}/${submission.maxScore}</span></article>`).join('') : '<div class="empty-state">Chưa có bài nộp.</div>'}`;
      $('#teacherAssignments').querySelectorAll('[data-delete-assignment]').forEach(button => button.addEventListener('click', () => { state.assignments = state.assignments.filter(item => item.id !== button.dataset.deleteAssignment); persist(); renderTeacherAssignments(); notify('Đã xóa đề.'); }));
    }
    function deleteExercise(id) {
      state.exercises = state.exercises.filter(exercise => exercise.id !== id);
      state.assignments = state.assignments.map(assignment => ({ ...assignment, exerciseIds: assignment.exerciseIds.filter(exerciseId => exerciseId !== id) })).filter(assignment => assignment.exerciseIds.length);
      persist(); renderChoices(); renderTeacherExercises(); renderTeacherAssignments(); notify('Đã xóa bài tập.');
    }
    function showTeacherView(view) {
      ['exercises', 'create', 'assignments'].forEach(name => { $(`#teacher${name[0].toUpperCase()}${name.slice(1)}`).classList.toggle('hidden', name !== view); });
      document.querySelectorAll('[data-teacher-view]').forEach(button => button.classList.toggle('active', button.dataset.teacherView === view));
    }
    function activateRole(role) {
      const teacher = role === 'teacher';
      teacherPanel.classList.toggle('hidden', !teacher);
      studentPanel.classList.toggle('hidden', teacher);
      $('#roleTeacher').classList.toggle('active', teacher);
      $('#roleStudent').classList.toggle('active', !teacher);
      if (!teacher && currentUser) {
        $('#studentName').value = currentUser.name;
        $('#studentId').value = currentUser.studentId;
        $('#studentName').readOnly = true;
        $('#studentId').readOnly = true;
      }
    }
    document.addEventListener('javalab-auth-change', () => {
      if (!currentUser) {
        teacherPanel.classList.add('hidden');
        studentPanel.classList.remove('hidden');
        $('#studentName').readOnly = false;
        $('#studentId').readOnly = false;
        return;
      }
      activateRole(currentUser.role);
    });
    document.querySelectorAll('[data-teacher-view]').forEach(button => button.addEventListener('click', () => showTeacherView(button.dataset.teacherView)));
    document.querySelectorAll('[data-student-view]').forEach(button => button.addEventListener('click', () => {
      const history = button.dataset.studentView === 'history';
      $('#studentStart').classList.toggle('hidden', history);
      $('#studentHistory').classList.toggle('hidden', !history);
      $('#assignmentWorkspace').classList.add('hidden');
      document.querySelectorAll('[data-student-view]').forEach(item => item.classList.toggle('active', item === button));
      if (history) renderStudentHistory();
    }));
    function renderStudentHistory() {
      const myId = currentUser?.studentId || $('#studentId').value.trim();
      const submissions = state.submissions.filter(item => !myId || item.studentId === myId);
      $('#studentHistory').innerHTML = `<div class="content-title-row"><div><h2>Lịch sử nộp bài</h2><p>${myId ? `Kết quả của mã sinh viên ${escapeHtml(myId)}.` : 'Nhập mã sinh viên để lọc kết quả của bạn.'}</p></div></div>${submissions.length ? submissions.map(item => `<article class="history-card"><strong>${escapeHtml(item.type)} · ${escapeHtml(item.date)}</strong><p>${escapeHtml(item.exerciseTitles.join(', '))}</p><span class="assignment-meta">${item.correct}/${item.total} test đúng · ${item.score}/${item.maxScore} điểm</span></article>`).join('') : '<div class="empty-state">Chưa tìm thấy bài nộp. Hãy hoàn thành bài tập để xem kết quả tại đây.</div>'}`;
    }
    document.querySelectorAll('input[name="mode"]').forEach(input => input.addEventListener('change', () => {
      document.querySelectorAll('.mode-option').forEach(option => option.classList.toggle('selected', option.querySelector('input').checked));
      $('#exerciseChoices').querySelectorAll('input').forEach(choice => { choice.checked = false; choice.closest('.exercise-choice').classList.remove('selected'); });
      renderChoices();
    }));
    $('#roleStudent').addEventListener('click', () => {
      if (!currentUser) { openAuthDialog('login'); return; }
      if (currentUser.role !== 'student') { notify('Tài khoản giáo viên không thể vào khu vực sinh viên.'); return; }
      activateRole('student');
    });
    $('#roleTeacher').addEventListener('click', () => {
      if (!currentUser) { openAuthDialog('login'); return; }
      if (currentUser.role !== 'teacher') { notify('Chỉ tài khoản giáo viên mới mở được khu vực giáo viên.'); return; }
      activateRole('teacher');
    });
    $('#studentForm').addEventListener('submit', event => {
      event.preventDefault();
      if (!currentUser) { openAuthDialog('login'); return; }
      if (currentUser.role !== 'student') { notify('Hãy đăng nhập bằng tài khoản sinh viên để nộp bài.'); return; }
      const selected = [...$('#exerciseChoices').querySelectorAll('input:checked')].map(input => exerciseById(input.value)).filter(Boolean);
      const mode = document.querySelector('input[name="mode"]:checked').value;
      if ((mode === 'practice' && selected.length !== 1) || (mode === 'exam' && (selected.length < 2 || selected.length > 3))) { notify(mode === 'exam' ? 'Vui lòng chọn từ 2 đến 3 bài thi.' : 'Vui lòng chọn 1 bài kiểm tra.'); return; }
      const name = currentUser.name;
      const studentId = currentUser.studentId;
      renderAssignment(selected, mode, name, studentId);
      $('#studentStart').classList.add('hidden');
      $('#studentHistory').classList.add('hidden');
      $('#assignmentWorkspace').classList.remove('hidden');
      document.querySelectorAll('[data-student-view]').forEach(button => button.classList.remove('active'));
    });
    function renderAssignment(exercises, mode, name, studentId) {
      const workspace = $('#assignmentWorkspace');
      const totalTests = exercises.reduce((sum, exercise) => sum + exercise.tests.length, 0);
      workspace.innerHTML = `<div class="content-title-row"><div><h2>${mode === 'exam' ? 'Bài thi của bạn' : 'Bài kiểm tra của bạn'}</h2><p>${escapeHtml(name)} · MSSV ${escapeHtml(studentId)} · ${exercises.length} bài · tối đa ${totalTests * 2} điểm</p></div><button id="returnToList" class="mini-button" type="button">← Danh sách bài</button></div><form id="submissionForm">${exercises.map((exercise, exerciseIndex) => `<section class="student-problem"><h3>${exerciseIndex + 1}. ${escapeHtml(exercise.title)} <span class="difficulty ${difficultyClass(exercise.difficulty)}">${escapeHtml(exercise.difficulty)}</span></h3><p>${escapeHtml(exercise.statement)}</p>${exercise.example ? `<pre>${escapeHtml(exercise.example)}</pre>` : ''}</section><section class="answer-card"><h4>Lời giải Java</h4><textarea name="code-${escapeHtml(exercise.id)}" spellcheck="false" placeholder="Nhập mã nguồn Java của bạn..." required></textarea><label>Kết quả chương trình cho từng bộ test <small>(mỗi test đúng được 2 điểm)</small></label>${exercise.tests.map((test, testIndex) => `<div class="test-output-row"><span>Test ${testIndex + 1} · Input: <code>${escapeHtml(test.input || '(rỗng)')}</code></span><input class="student-output" name="output-${escapeHtml(exercise.id)}-${testIndex}" required placeholder="Nhập đầu ra"></div>`).join('')}</section>`).join('')}<button class="button button-primary" type="submit">Nộp bài & xem điểm <span>→</span></button></form><div id="scoreArea"></div>`;
      $('#returnToList').addEventListener('click', () => { workspace.classList.add('hidden'); $('#studentStart').classList.remove('hidden'); });
      $('#submissionForm').addEventListener('submit', event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        let correct = 0;
        exercises.forEach(exercise => exercise.tests.forEach((test, testIndex) => {
          const actual = data.get(`output-${exercise.id}-${testIndex}`);
          if (normalize(actual) === normalize(test.expected)) correct += 1;
        }));
        const maxScore = totalTests * 2;
        const score = correct * 2;
        const record = { name, studentId, type: mode === 'exam' ? 'Thi' : 'Kiểm tra', exerciseTitles: exercises.map(exercise => exercise.title), codes: exercises.map(exercise => ({ id: exercise.id, code: data.get(`code-${exercise.id}`) })), correct, total: totalTests, score, maxScore, date: new Date().toLocaleString('vi-VN') };
        state.submissions.unshift(record);
        persist();
        $('#scoreArea').innerHTML = `<div class="score-result"><strong>${score} / ${maxScore}</strong><span>${correct} / ${totalTests} test đúng · ${score === maxScore ? 'Xuất sắc! Bạn đã vượt qua tất cả test.' : 'Hãy xem lại các test chưa đạt và thử lại nhé.'}</span></div>`;
        $('#submissionForm').querySelectorAll('button[type="submit"], textarea, input').forEach(element => element.disabled = true);
        notify(`Đã nộp bài. Điểm của bạn: ${score}/${maxScore}.`);
      });
    }
    renderChoices(); renderTeacherExercises(); renderCreateForm(); renderTeacherAssignments();
    if (currentUser) activateRole(currentUser.role);
  }

  initAuth();
  initThemePicker();
  initProfile();
  renderChapters();
  initPractice();
})();
