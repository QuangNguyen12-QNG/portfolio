import type { Translations } from './types';

/**
 * Bilingual copy (Vietnamese / English) for the whole site.
 *
 * Content is rewritten professionally from the CV for an HR audience —
 * it is NOT a verbatim copy. No achievements or metrics are invented;
 * where the CV lacked detail, phrasing stays qualitative and items that
 * the owner should confirm are flagged in the UI.
 */
export const translations: Translations = {
  vi: {
    // Navigation
    'nav.home': 'Trang chủ',
    'nav.about': 'Giới thiệu',
    'nav.services': 'Năng lực',
    'nav.skills': 'Kỹ năng',
    'nav.projects': 'Dự án',
    'nav.education': 'Học vấn',
    'nav.contact': 'Liên hệ',

    // Controls
    'control.toggleLanguage': 'Chuyển ngôn ngữ',
    'control.toggleTheme': 'Đổi giao diện sáng/tối',
    'control.openMenu': 'Mở menu',
    'control.closeMenu': 'Đóng menu',

    // Hero
    'hero.greeting': 'Xin chào, tôi là',
    'hero.name': 'Nguyễn Văn Quang',
    'hero.role': 'Fresher Backend Developer',
    'hero.tagline':
      'Sinh viên Công nghệ Thông tin đam mê xây dựng backend đáng tin cậy và khám phá AI. Sẵn sàng học hỏi và tạo ra giá trị thực tế.',
    'hero.ctaProjects': 'Xem dự án',
    'hero.ctaCv': 'Tải CV',
    'hero.available': 'Đang tìm cơ hội thực tập / Junior',
    'hero.scroll': 'Cuộn xuống',

    // About
    'about.title': 'Giới thiệu',
    'about.subtitle': 'Đôi nét về tôi',
    'about.p1':
      'Tôi là sinh viên năm cuối ngành Công nghệ Thông tin tại Trường Đại học Sư phạm TP. Hồ Chí Minh, với định hướng trở thành lập trình viên Backend.',
    'about.p2':
      'Tôi đã tham gia các dự án về phát triển backend với Node.js, xử lý dữ liệu cho mô hình AI và thiết kế giao diện. Tôi đề cao tinh thần trách nhiệm, ham học hỏi và luôn muốn tích lũy kinh nghiệm thực tế để đóng góp giá trị cho đội ngũ.',
    'about.factLocation': 'Địa điểm',
    'about.factEducation': 'Học vấn',
    'about.factFocus': 'Định hướng',
    'about.factFocusValue': 'Backend & AI',
    'about.factStatus': 'Trạng thái',
    'about.factStatusValue': 'Sẵn sàng làm việc',

    // Skills
    'skills.title': 'Kỹ năng',
    'skills.subtitle': 'Công nghệ & công cụ tôi sử dụng',
    'skills.languages': 'Ngôn ngữ lập trình',
    'skills.database': 'Cơ sở dữ liệu',
    'skills.tools': 'Công cụ & Công nghệ',
    'skills.soft': 'Kỹ năng mềm',
    'skills.soft.teamwork': 'Làm việc nhóm',
    'skills.soft.problemSolving': 'Giải quyết vấn đề',
    'skills.soft.timeManagement': 'Quản lý thời gian',

    // Projects
    'projects.title': 'Dự án',
    'projects.subtitle': 'Một số dự án tôi đã tham gia',
    'projects.roleLabel': 'Vai trò',
    'projects.techLabel': 'Công nghệ',
    'projects.viewCode': 'Mã nguồn',
    'projects.viewDemo': 'Xem demo',
    'projects.confirmNote': 'Cần cập nhật liên kết',
    'projects.inventory.title': 'Hệ thống quản lý kho điện tử',
    'projects.inventory.role': 'Backend Developer',
    'projects.inventory.description':
      'Xây dựng backend ổn định và có khả năng mở rộng, tích hợp cơ sở dữ liệu (SQL Server / MongoDB) và kiểm thử, xác thực API bằng Postman.',
    'projects.emotion.title':
      'Mô hình đánh giá mức độ tập trung học tập qua biểu cảm khuôn mặt',
    'projects.emotion.role': 'Xây dựng bộ dữ liệu',
    'projects.emotion.description':
      'Thu thập và tiền xử lý dữ liệu biểu cảm khuôn mặt của học sinh (phát hiện khuôn mặt, cắt ảnh, chuẩn hóa) phục vụ mô hình nhận diện cảm xúc dựa trên CNN.',
    'projects.exam.title': 'Hệ thống ngân hàng câu hỏi thi trực tuyến',
    'projects.exam.role': 'Thiết kế UI/UX',
    'projects.exam.description':
      'Thiết kế giao diện trực quan, thân thiện với người dùng bằng Figma cho hệ thống tạo và quản lý ngân hàng câu hỏi thi.',

    // Education
    'education.title': 'Học vấn',
    'education.subtitle': 'Quá trình học tập',
    'education.hcmue.school': 'Trường Đại học Sư phạm TP. Hồ Chí Minh',
    'education.hcmue.degree': 'Chuyên ngành: Công nghệ Thông tin',
    'education.hcmue.detail':
      'Tham gia nghiên cứu khoa học cấp khoa.',

    // Contact
    'contact.title': 'Liên hệ',
    'contact.subtitle': 'Hãy kết nối với tôi',
    'contact.intro':
      'Bạn có cơ hội phù hợp hoặc muốn trao đổi? Gửi tin nhắn cho tôi qua form bên dưới hoặc các kênh liên hệ.',
    'contact.form.name': 'Họ và tên',
    'contact.form.namePlaceholder': 'Nguyễn Văn A',
    'contact.form.email': 'Email',
    'contact.form.emailPlaceholder': 'ban@example.com',
    'contact.form.subject': 'Tiêu đề',
    'contact.form.subjectPlaceholder': 'Cơ hội hợp tác',
    'contact.form.message': 'Nội dung',
    'contact.form.messagePlaceholder': 'Xin chào Quang, tôi muốn trao đổi về...',
    'contact.form.submit': 'Gửi tin nhắn',
    'contact.form.sending': 'Đang gửi...',
    'contact.form.success': 'Cảm ơn bạn! Tin nhắn đã được gửi thành công.',
    'contact.form.error': 'Có lỗi xảy ra. Vui lòng thử lại hoặc gửi email trực tiếp.',
    'contact.validation.nameMin': 'Vui lòng nhập ít nhất 2 ký tự.',
    'contact.validation.emailInvalid': 'Email không hợp lệ.',
    'contact.validation.subjectMin': 'Vui lòng nhập tiêu đề.',
    'contact.validation.messageMin': 'Nội dung cần ít nhất 10 ký tự.',
    'contact.info.email': 'Email',
    'contact.info.phone': 'Điện thoại',
    'contact.info.location': 'Địa điểm',

    // Stats
    'stats.projects': 'Dự án tiêu biểu',
    'stats.tech': 'Công nghệ & công cụ',
    'stats.grad': 'Tốt nghiệp (dự kiến)',
    'stats.focus': 'Định hướng chính',

    // Services / What I Do
    'services.title': 'Tôi có thể làm gì',
    'services.subtitle': 'Các mảng tôi có thể đóng góp',
    'services.backend.title': 'Phát triển Backend',
    'services.backend.description':
      'Xây dựng REST API với Node.js & Express.js, tích hợp cơ sở dữ liệu, chú trọng độ tin cậy và khả năng mở rộng.',
    'services.database.title': 'Thiết kế Cơ sở dữ liệu',
    'services.database.description':
      'Làm việc với SQL Server và MongoDB: thiết kế cấu trúc dữ liệu, truy vấn và thao tác dữ liệu.',
    'services.api.title': 'Phát triển & Kiểm thử API',
    'services.api.description':
      'Thiết kế, phát triển và kiểm thử API; xác thực endpoint bằng Postman để đảm bảo tính đúng đắn.',
    'services.ai.title': 'Xử lý dữ liệu cho AI',
    'services.ai.description':
      'Thu thập và tiền xử lý dữ liệu (ảnh khuôn mặt) phục vụ mô hình học máy dựa trên CNN.',

    // Skills — currently learning
    'skills.learning': 'Đang tìm hiểu',
    'skills.learningNote': '* Đang nâng cao — cập nhật theo lộ trình học tập.',

    // Project highlights
    'projects.highlightsLabel': 'Điểm nổi bật',
    'projects.inventory.h1':
      'Thiết kế & xây dựng REST API bằng Node.js và Express.js',
    'projects.inventory.h2': 'Tích hợp cơ sở dữ liệu SQL Server / MongoDB',
    'projects.inventory.h3': 'Kiểm thử và xác thực API bằng Postman',
    'projects.emotion.h1':
      'Xây dựng pipeline tiền xử lý: phát hiện khuôn mặt, cắt ảnh, chuẩn hóa',
    'projects.emotion.h2': 'Chuẩn bị bộ dữ liệu cho mô hình nhận diện cảm xúc CNN',
    'projects.emotion.h3':
      'Xử lý ảnh với Python và các thư viện thị giác máy tính',
    'projects.exam.h1': 'Thiết kế wireframe và giao diện trên Figma',
    'projects.exam.h2': 'Tối ưu trải nghiệm cho luồng tạo & quản lý câu hỏi',
    'projects.exam.h3': 'Đảm bảo giao diện trực quan, nhất quán, dễ sử dụng',

    // Education — coursework
    'education.courseworkLabel': 'Môn học liên quan',
    'education.course.dsa': 'Cấu trúc dữ liệu & Giải thuật',
    'education.course.database': 'Cơ sở dữ liệu',
    'education.course.web': 'Lập trình Web',
    'education.course.oop': 'Lập trình hướng đối tượng',
    'education.course.network': 'Mạng máy tính',

    // Footer
    'footer.tagline': 'Fresher Backend Developer',
    'footer.rights': 'Bảo lưu mọi quyền.',
    'footer.builtWith': 'Xây dựng bằng Next.js & Tailwind CSS',
    'footer.backToTop': 'Lên đầu trang',
  },

  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.education': 'Education',
    'nav.contact': 'Contact',

    // Controls
    'control.toggleLanguage': 'Switch language',
    'control.toggleTheme': 'Toggle light/dark theme',
    'control.openMenu': 'Open menu',
    'control.closeMenu': 'Close menu',

    // Hero
    'hero.greeting': "Hi, I'm",
    'hero.name': 'Nguyen Van Quang',
    'hero.role': 'Fresher Backend Developer',
    'hero.tagline':
      'An Information Technology student passionate about building reliable backends and exploring AI. Eager to learn and deliver real value.',
    'hero.ctaProjects': 'View projects',
    'hero.ctaCv': 'Download CV',
    'hero.available': 'Open to internship / fresher roles',
    'hero.scroll': 'Scroll down',

    // About
    'about.title': 'About',
    'about.subtitle': 'A little about me',
    'about.p1':
      'I am a final-year Information Technology student at Ho Chi Minh City University of Education, aiming to grow as a Backend Developer.',
    'about.p2':
      'I have contributed to projects across backend development with Node.js, data processing for AI models, and interface design. I value responsibility, a strong willingness to learn, and gaining hands-on experience to add value to the team.',
    'about.factLocation': 'Location',
    'about.factEducation': 'Education',
    'about.factFocus': 'Focus',
    'about.factFocusValue': 'Backend & AI',
    'about.factStatus': 'Status',
    'about.factStatusValue': 'Available to work',

    // Skills
    'skills.title': 'Skills',
    'skills.subtitle': 'Technologies & tools I work with',
    'skills.languages': 'Programming Languages',
    'skills.database': 'Databases',
    'skills.tools': 'Tools & Technologies',
    'skills.soft': 'Soft Skills',
    'skills.soft.teamwork': 'Teamwork',
    'skills.soft.problemSolving': 'Problem-solving',
    'skills.soft.timeManagement': 'Time management',

    // Projects
    'projects.title': 'Projects',
    'projects.subtitle': 'Selected projects I have worked on',
    'projects.roleLabel': 'Role',
    'projects.techLabel': 'Tech',
    'projects.viewCode': 'Source',
    'projects.viewDemo': 'Live demo',
    'projects.confirmNote': 'Link to be updated',
    'projects.inventory.title': 'Electronic Inventory Management System',
    'projects.inventory.role': 'Backend Developer',
    'projects.inventory.description':
      'Built a reliable and scalable backend, integrating the database (SQL Server / MongoDB) and testing & validating APIs with Postman.',
    'projects.emotion.title':
      'Learning Engagement Assessment via Facial Expression Analysis',
    'projects.emotion.role': 'Dataset Builder',
    'projects.emotion.description':
      'Collected and preprocessed student facial expression data (face detection, cropping, normalization) for a CNN-based emotion recognition model.',
    'projects.exam.title': 'Online Examination Question Bank System',
    'projects.exam.role': 'UI/UX Designer',
    'projects.exam.description':
      'Designed a clean, user-friendly interface in Figma for creating and managing an online exam question bank.',

    // Education
    'education.title': 'Education',
    'education.subtitle': 'My academic background',
    'education.hcmue.school': 'Ho Chi Minh City University of Education',
    'education.hcmue.degree': 'Major: Information Technology',
    'education.hcmue.detail': "Participated in the faculty's scientific research.",

    // Contact
    'contact.title': 'Contact',
    'contact.subtitle': "Let's connect",
    'contact.intro':
      'Have a relevant opportunity or just want to chat? Send me a message using the form below or reach out through my channels.',
    'contact.form.name': 'Full name',
    'contact.form.namePlaceholder': 'John Doe',
    'contact.form.email': 'Email',
    'contact.form.emailPlaceholder': 'you@example.com',
    'contact.form.subject': 'Subject',
    'contact.form.subjectPlaceholder': 'Collaboration opportunity',
    'contact.form.message': 'Message',
    'contact.form.messagePlaceholder': 'Hi Quang, I would like to talk about...',
    'contact.form.submit': 'Send message',
    'contact.form.sending': 'Sending...',
    'contact.form.success': 'Thank you! Your message has been sent successfully.',
    'contact.form.error':
      'Something went wrong. Please try again or email me directly.',
    'contact.validation.nameMin': 'Please enter at least 2 characters.',
    'contact.validation.emailInvalid': 'Please enter a valid email.',
    'contact.validation.subjectMin': 'Please enter a subject.',
    'contact.validation.messageMin': 'Message must be at least 10 characters.',
    'contact.info.email': 'Email',
    'contact.info.phone': 'Phone',
    'contact.info.location': 'Location',

    // Stats
    'stats.projects': 'Featured projects',
    'stats.tech': 'Technologies & tools',
    'stats.grad': 'Expected graduation',
    'stats.focus': 'Main focus',

    // Services / What I Do
    'services.title': 'What I Do',
    'services.subtitle': 'Areas where I can contribute',
    'services.backend.title': 'Backend Development',
    'services.backend.description':
      'Building REST APIs with Node.js & Express.js and integrating databases, with a focus on reliability and scalability.',
    'services.database.title': 'Database Design',
    'services.database.description':
      'Working with SQL Server and MongoDB: data modeling, querying, and data manipulation.',
    'services.api.title': 'API Development & Testing',
    'services.api.description':
      'Designing, building, and testing APIs; validating endpoints with Postman for correctness.',
    'services.ai.title': 'AI Data Processing',
    'services.ai.description':
      'Collecting and preprocessing data (facial images) for CNN-based machine learning models.',

    // Skills — currently learning
    'skills.learning': 'Currently Learning',
    'skills.learningNote': '* Actively improving — updated as I progress.',

    // Project highlights
    'projects.highlightsLabel': 'Highlights',
    'projects.inventory.h1':
      'Designed & built REST APIs with Node.js and Express.js',
    'projects.inventory.h2': 'Integrated SQL Server / MongoDB databases',
    'projects.inventory.h3': 'Tested and validated APIs with Postman',
    'projects.emotion.h1':
      'Built a preprocessing pipeline: face detection, cropping, normalization',
    'projects.emotion.h2':
      'Prepared the dataset for a CNN-based emotion recognition model',
    'projects.emotion.h3':
      'Processed images with Python and computer-vision libraries',
    'projects.exam.h1': 'Designed wireframes and the interface in Figma',
    'projects.exam.h2': 'Optimized the flow for creating & managing questions',
    'projects.exam.h3': 'Ensured a clean, consistent, easy-to-use interface',

    // Education — coursework
    'education.courseworkLabel': 'Relevant coursework',
    'education.course.dsa': 'Data Structures & Algorithms',
    'education.course.database': 'Databases',
    'education.course.web': 'Web Programming',
    'education.course.oop': 'Object-Oriented Programming',
    'education.course.network': 'Computer Networks',

    // Footer
    'footer.tagline': 'Fresher Backend Developer',
    'footer.rights': 'All rights reserved.',
    'footer.builtWith': 'Built with Next.js & Tailwind CSS',
    'footer.backToTop': 'Back to top',
  },
};
