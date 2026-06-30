/* ============================================================
   STUDENT MANAGEMENT SYSTEM — Application Logic
   ============================================================
   Architecture: MVC-inspired with Service Layer
   - Models:     Data structures & localStorage persistence
   - Services:   Business logic, validation, CRUD operations
   - Controller: Event handling & UI orchestration
   - Views:      DOM rendering & template generation
   ============================================================ */

// ===== DATA MODELS & STORE =====
const Store = {
    _data: {
        students: [],
        departments: [],
        courses: [],
        enrollments: [],
        nextIds: { students: 1, departments: 1, courses: 1, enrollments: 1 }
    },

    init() {
        const saved = localStorage.getItem('sms_data');
        if (saved) {
            try {
                this._data = JSON.parse(saved);
            } catch (e) {
                console.error('Failed to parse stored data:', e);
                this._seedData();
            }
        } else {
            this._seedData();
        }
    },

    _seedData() {
        // Seed departments
        this._data.departments = [
            { id: 1, name: 'Computer Science', code: 'CS', head: 'Dr. Alan Turing', phone: '555-0101', email: 'cs@university.edu', description: 'Study of computation, algorithms, and information systems.' },
            { id: 2, name: 'Mathematics', code: 'MATH', head: 'Dr. Emmy Noether', phone: '555-0102', email: 'math@university.edu', description: 'Pure and applied mathematics.' },
            { id: 3, name: 'Physics', code: 'PHY', head: 'Dr. Marie Curie', phone: '555-0103', email: 'phy@university.edu', description: 'Study of matter, energy, and the fundamental forces of nature.' },
            { id: 4, name: 'Literature', code: 'LIT', head: 'Dr. Maya Angelou', phone: '555-0104', email: 'lit@university.edu', description: 'Study of written works and literary analysis.' },
            { id: 5, name: 'Business Administration', code: 'BUS', head: 'Dr. Peter Drucker', phone: '555-0105', email: 'bus@university.edu', description: 'Management, finance, and organizational leadership.' }
        ];

        // Seed courses
        this._data.courses = [
            { id: 1, code: 'CS101', name: 'Intro to Programming', departmentId: 1, credits: 3, instructor: 'Prof. Knuth' },
            { id: 2, code: 'CS201', name: 'Data Structures', departmentId: 1, credits: 4, instructor: 'Prof. Dijkstra' },
            { id: 3, code: 'CS301', name: 'Algorithms', departmentId: 1, credits: 4, instructor: 'Prof. Cormen' },
            { id: 4, code: 'MATH101', name: 'Calculus I', departmentId: 2, credits: 4, instructor: 'Prof. Euler' },
            { id: 5, code: 'MATH201', name: 'Linear Algebra', departmentId: 2, credits: 3, instructor: 'Prof. Gauss' },
            { id: 6, code: 'PHY101', name: 'Mechanics', departmentId: 3, credits: 4, instructor: 'Prof. Newton' },
            { id: 7, code: 'PHY201', name: 'Electromagnetism', departmentId: 3, credits: 4, instructor: 'Prof. Maxwell' },
            { id: 8, code: 'LIT101', name: 'World Literature', departmentId: 4, credits: 3, instructor: 'Prof. Shakespeare' },
            { id: 9, code: 'BUS101', name: 'Principles of Management', departmentId: 5, credits: 3, instructor: 'Prof. Porter' },
            { id: 10, code: 'BUS201', name: 'Financial Accounting', departmentId: 5, credits: 3, instructor: 'Prof. Buffett' }
        ];

        // Seed students
        this._data.students = [
            { id: 1, firstName: 'James', lastName: 'Anderson', email: 'james.anderson@uni.edu', phone: '555-1001', departmentId: 1, gpa: 3.85, status: 'active', enrollDate: '2024-08-15', address: '123 Maple St', dob: '2002-03-15' },
            { id: 2, firstName: 'Sarah', lastName: 'Chen', email: 'sarah.chen@uni.edu', phone: '555-1002', departmentId: 1, gpa: 3.92, status: 'active', enrollDate: '2024-08-15', address: '456 Oak Ave', dob: '2001-07-22' },
            { id: 3, firstName: 'Michael', lastName: 'Brown', email: 'michael.brown@uni.edu', phone: '555-1003', departmentId: 2, gpa: 3.45, status: 'active', enrollDate: '2023-08-20', address: '789 Pine Rd', dob: '2001-11-08' },
            { id: 4, firstName: 'Emily', lastName: 'Davis', email: 'emily.davis@uni.edu', phone: '555-1004', departmentId: 3, gpa: 3.78, status: 'active', enrollDate: '2024-01-10', address: '321 Elm Blvd', dob: '2002-05-30' },
            { id: 5, firstName: 'Robert', lastName: 'Garcia', email: 'robert.garcia@uni.edu', phone: '555-1005', departmentId: 4, gpa: 2.95, status: 'inactive', enrollDate: '2022-08-18', address: '654 Birch Ln', dob: '2000-09-14' },
            { id: 6, firstName: 'Lisa', lastName: 'Martinez', email: 'lisa.martinez@uni.edu', phone: '555-1006', departmentId: 5, gpa: 3.60, status: 'active', enrollDate: '2023-08-20', address: '987 Cedar Dr', dob: '2001-01-25' },
            { id: 7, firstName: 'David', lastName: 'Wilson', email: 'david.wilson@uni.edu', phone: '555-1007', departmentId: 1, gpa: 3.20, status: 'graduated', enrollDate: '2021-08-16', address: '147 Walnut Way', dob: '1999-12-03' },
            { id: 8, firstName: 'Jessica', lastName: 'Taylor', email: 'jessica.taylor@uni.edu', phone: '555-1008', departmentId: 2, gpa: 3.55, status: 'active', enrollDate: '2024-08-15', address: '258 Spruce Ct', dob: '2002-08-19' },
            { id: 9, firstName: 'Daniel', lastName: 'Thomas', email: 'daniel.thomas@uni.edu', phone: '555-1009', departmentId: 3, gpa: 2.80, status: 'suspended', enrollDate: '2023-01-12', address: '369 Ash Pl', dob: '2001-04-07' },
            { id: 10, firstName: 'Amanda', lastName: 'Jackson', email: 'amanda.jackson@uni.edu', phone: '555-1010', departmentId: 5, gpa: 3.70, status: 'active', enrollDate: '2024-01-10', address: '480 Willow St', dob: '2002-06-28' },
            { id: 11, firstName: 'Christopher', lastName: 'White', email: 'chris.white@uni.edu', phone: '555-1011', departmentId: 1, gpa: 3.95, status: 'active', enrollDate: '2023-08-20', address: '591 Redwood Ave', dob: '2001-10-12' },
            { id: 12, firstName: 'Sophia', lastName: 'Harris', email: 'sophia.harris@uni.edu', phone: '555-1012', departmentId: 4, gpa: 3.40, status: 'active', enrollDate: '2024-08-15', address: '702 Cypress Rd', dob: '2002-02-18' }
        ];

        // Seed enrollments
        this._data.enrollments = [
            { id: 1, studentId: 1, courseId: 1, enrollDate: '2024-08-15', grade: 'A' },
            { id: 2, studentId: 1, courseId: 4, enrollDate: '2024-08-15', grade: 'A-' },
            { id: 3, studentId: 2, courseId: 2, enrollDate: '2024-08-15', grade: 'A+' },
            { id: 4, studentId: 2, courseId: 3, enrollDate: '2024-08-15', grade: 'A' },
            { id: 5, studentId: 3, courseId: 4, enrollDate: '2023-08-20', grade: 'B+' },
            { id: 6, studentId: 3, courseId: 5, enrollDate: '2023-08-20', grade: 'B' },
            { id: 7, studentId: 4, courseId: 6, enrollDate: '2024-01-10', grade: 'A-' },
            { id: 8, studentId: 5, courseId: 8, enrollDate: '2022-08-18', grade: 'C+' },
            { id: 9, studentId: 6, courseId: 9, enrollDate: '2023-08-20', grade: 'B+' },
            { id: 10, studentId: 6, courseId: 10, enrollDate: '2023-08-20', grade: 'A-' },
            { id: 11, studentId: 11, courseId: 1, enrollDate: '2023-08-20', grade: 'A+' },
            { id: 12, studentId: 11, courseId: 2, enrollDate: '2024-01-10', grade: 'A' },
            { id: 13, studentId: 12, courseId: 8, enrollDate: '2024-08-15', grade: 'Pending' }
        ];

        this._data.nextIds = { students: 13, departments: 6, courses: 11, enrollments: 14 };
        this.save();
    },

    save() {
        localStorage.setItem('sms_data', JSON.stringify(this._data));
    },

    getAll(entity) { return [...this._data[entity]]; },

    getById(entity, id) {
        return this._data[entity].find(item => item.id === id) || null;
    },

    create(entity, item) {
        item.id = this._data.nextIds[entity]++;
        this._data[entity].push({ ...item });
        this.save();
        return item;
    },

    update(entity, id, updates) {
        const idx = this._data[entity].findIndex(item => item.id === id);
        if (idx === -1) return null;
        this._data[entity][idx] = { ...this._data[entity][idx], ...updates, id };
        this.save();
        return this._data[entity][idx];
    },

    delete(entity, id) {
        const idx = this._data[entity].findIndex(item => item.id === id);
        if (idx === -1) return false;
        this._data[entity].splice(idx, 1);
        this.save();
        return true;
    },

    query(entity, filterFn) {
        return this._data[entity].filter(filterFn);
    }
};


// ===== VALIDATION SERVICE =====
const Validator = {
    rules: {
        required: (value, label) => {
            if (!value || (typeof value === 'string' && !value.trim())) {
                return `${label} is required`;
            }
            return null;
        },
        email: (value) => {
            if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                return 'Please enter a valid email address';
            }
            return null;
        },
        phone: (value) => {
            if (value && !/^[\d\s\-+().]{7,20}$/.test(value)) {
                return 'Please enter a valid phone number';
            }
            return null;
        },
        gpa: (value) => {
            const num = parseFloat(value);
            if (isNaN(num) || num < 0 || num > 4.0) {
                return 'GPA must be between 0.00 and 4.00';
            }
            return null;
        },
        credits: (value) => {
            const num = parseInt(value);
            if (isNaN(num) || num < 1 || num > 12) {
                return 'Credits must be between 1 and 12';
            }
            return null;
        },
        minLength: (value, label, len) => {
            if (value && value.length < len) {
                return `${label} must be at least ${len} characters`;
            }
            return null;
        },
        uniqueEmail: (value, entity, excludeId) => {
            const existing = Store.query(entity, s => s.email === value && s.id !== excludeId);
            if (existing.length > 0) {
                return 'This email is already in use';
            }
            return null;
        },
        uniqueCode: (value, entity, excludeId) => {
            const field = entity === 'departments' ? 'code' : 'code';
            const existing = Store.query(entity, item => item.code === value && item.id !== excludeId);
            if (existing.length > 0) {
                return 'This code is already in use';
            }
            return null;
        }
    },

    validate(fields) {
        const errors = {};
        let isValid = true;

        fields.forEach(({ name, value, label, rules }) => {
            for (const rule of rules) {
                let error = null;
                if (typeof rule === 'string') {
                    error = this.rules[rule](value, label);
                } else if (typeof rule === 'object') {
                    error = this.rules[rule.type](value, ...rule.args);
                }
                if (error) {
                    errors[name] = error;
                    isValid = false;
                    break;
                }
            }
        });

        return { isValid, errors };
    }
};


// ===== VIEW TEMPLATES =====
const Views = {
    // --- Student Form ---
    studentForm(student = null, departments = []) {
        const isEdit = !!student;
        return `
            <form id="student-form" novalidate>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">First Name <span class="required">*</span></label>
                        <input type="text" class="form-input" name="firstName" id="input-firstName" 
                               value="${isEdit ? this._esc(student.firstName) : ''}" placeholder="Enter first name" autocomplete="off">
                        <span class="form-error" id="error-firstName"></span>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Last Name <span class="required">*</span></label>
                        <input type="text" class="form-input" name="lastName" id="input-lastName" 
                               value="${isEdit ? this._esc(student.lastName) : ''}" placeholder="Enter last name" autocomplete="off">
                        <span class="form-error" id="error-lastName"></span>
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label">Email Address <span class="required">*</span></label>
                    <input type="email" class="form-input" name="email" id="input-email" 
                           value="${isEdit ? this._esc(student.email) : ''}" placeholder="student@university.edu" autocomplete="off">
                    <span class="form-error" id="error-email"></span>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Phone</label>
                        <input type="tel" class="form-input" name="phone" id="input-phone" 
                               value="${isEdit ? this._esc(student.phone) : ''}" placeholder="555-0000" autocomplete="off">
                        <span class="form-error" id="error-phone"></span>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Date of Birth</label>
                        <input type="date" class="form-input" name="dob" id="input-dob" 
                               value="${isEdit ? student.dob : ''}">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Department <span class="required">*</span></label>
                        <select class="form-select" name="departmentId" id="input-departmentId">
                            <option value="">Select Department</option>
                            ${departments.map(d => `<option value="${d.id}" ${isEdit && student.departmentId === d.id ? 'selected' : ''}>${this._esc(d.name)}</option>`).join('')}
                        </select>
                        <span class="form-error" id="error-departmentId"></span>
                    </div>
                    <div class="form-group">
                        <label class="form-label">GPA <span class="required">*</span></label>
                        <input type="number" class="form-input" name="gpa" id="input-gpa" 
                               value="${isEdit ? student.gpa : ''}" placeholder="0.00" step="0.01" min="0" max="4" autocomplete="off">
                        <span class="form-error" id="error-gpa"></span>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Status <span class="required">*</span></label>
                        <select class="form-select" name="status" id="input-status">
                            <option value="">Select Status</option>
                            <option value="active" ${isEdit && student.status === 'active' ? 'selected' : ''}>Active</option>
                            <option value="inactive" ${isEdit && student.status === 'inactive' ? 'selected' : ''}>Inactive</option>
                            <option value="graduated" ${isEdit && student.status === 'graduated' ? 'selected' : ''}>Graduated</option>
                            <option value="suspended" ${isEdit && student.status === 'suspended' ? 'selected' : ''}>Suspended</option>
                        </select>
                        <span class="form-error" id="error-status"></span>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Enrollment Date</label>
                        <input type="date" class="form-input" name="enrollDate" id="input-enrollDate" 
                               value="${isEdit ? student.enrollDate : new Date().toISOString().split('T')[0]}">
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label">Address</label>
                    <input type="text" class="form-input" name="address" id="input-address" 
                           value="${isEdit ? this._esc(student.address || '') : ''}" placeholder="Full address" autocomplete="off">
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-outline" id="form-cancel">Cancel</button>
                    <button type="submit" class="btn btn-primary">${isEdit ? 'Update Student' : 'Add Student'}</button>
                </div>
            </form>
        `;
    },

    // --- Department Form ---
    departmentForm(dept = null) {
        const isEdit = !!dept;
        return `
            <form id="department-form" novalidate>
                <div class="form-group">
                    <label class="form-label">Department Name <span class="required">*</span></label>
                    <input type="text" class="form-input" name="name" id="input-name" 
                           value="${isEdit ? this._esc(dept.name) : ''}" placeholder="e.g., Computer Science" autocomplete="off">
                    <span class="form-error" id="error-name"></span>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Code <span class="required">*</span></label>
                        <input type="text" class="form-input" name="code" id="input-code" 
                               value="${isEdit ? this._esc(dept.code) : ''}" placeholder="e.g., CS" autocomplete="off" style="text-transform:uppercase">
                        <span class="form-error" id="error-code"></span>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Department Head</label>
                        <input type="text" class="form-input" name="head" id="input-head" 
                               value="${isEdit ? this._esc(dept.head || '') : ''}" placeholder="Dr. Name" autocomplete="off">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Phone</label>
                        <input type="tel" class="form-input" name="phone" id="input-phone" 
                               value="${isEdit ? this._esc(dept.phone || '') : ''}" placeholder="555-0000" autocomplete="off">
                        <span class="form-error" id="error-phone"></span>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Email</label>
                        <input type="email" class="form-input" name="email" id="input-email" 
                               value="${isEdit ? this._esc(dept.email || '') : ''}" placeholder="dept@university.edu" autocomplete="off">
                        <span class="form-error" id="error-email"></span>
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label">Description</label>
                    <textarea class="form-input form-textarea" name="description" id="input-description" 
                              placeholder="Brief description of the department">${isEdit ? this._esc(dept.description || '') : ''}</textarea>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-outline" id="form-cancel">Cancel</button>
                    <button type="submit" class="btn btn-primary">${isEdit ? 'Update Department' : 'Add Department'}</button>
                </div>
            </form>
        `;
    },

    // --- Course Form ---
    courseForm(course = null, departments = []) {
        const isEdit = !!course;
        return `
            <form id="course-form" novalidate>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Course Code <span class="required">*</span></label>
                        <input type="text" class="form-input" name="code" id="input-code" 
                               value="${isEdit ? this._esc(course.code) : ''}" placeholder="e.g., CS101" autocomplete="off" style="text-transform:uppercase">
                        <span class="form-error" id="error-code"></span>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Credits <span class="required">*</span></label>
                        <input type="number" class="form-input" name="credits" id="input-credits" 
                               value="${isEdit ? course.credits : ''}" placeholder="3" min="1" max="12" autocomplete="off">
                        <span class="form-error" id="error-credits"></span>
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label">Course Name <span class="required">*</span></label>
                    <input type="text" class="form-input" name="name" id="input-name" 
                           value="${isEdit ? this._esc(course.name) : ''}" placeholder="e.g., Data Structures" autocomplete="off">
                    <span class="form-error" id="error-name"></span>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Department <span class="required">*</span></label>
                        <select class="form-select" name="departmentId" id="input-departmentId">
                            <option value="">Select Department</option>
                            ${departments.map(d => `<option value="${d.id}" ${isEdit && course.departmentId === d.id ? 'selected' : ''}>${this._esc(d.name)}</option>`).join('')}
                        </select>
                        <span class="form-error" id="error-departmentId"></span>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Instructor</label>
                        <input type="text" class="form-input" name="instructor" id="input-instructor" 
                               value="${isEdit ? this._esc(course.instructor || '') : ''}" placeholder="Prof. Name" autocomplete="off">
                    </div>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-outline" id="form-cancel">Cancel</button>
                    <button type="submit" class="btn btn-primary">${isEdit ? 'Update Course' : 'Add Course'}</button>
                </div>
            </form>
        `;
    },

    // --- Enrollment Form ---
    enrollmentForm(enrollment = null, students = [], courses = []) {
        const isEdit = !!enrollment;
        return `
            <form id="enrollment-form" novalidate>
                <div class="form-group">
                    <label class="form-label">Student <span class="required">*</span></label>
                    <select class="form-select" name="studentId" id="input-studentId">
                        <option value="">Select Student</option>
                        ${students.map(s => `<option value="${s.id}" ${isEdit && enrollment.studentId === s.id ? 'selected' : ''}>${this._esc(s.firstName + ' ' + s.lastName)} (${s.id})</option>`).join('')}
                    </select>
                    <span class="form-error" id="error-studentId"></span>
                </div>
                <div class="form-group">
                    <label class="form-label">Course <span class="required">*</span></label>
                    <select class="form-select" name="courseId" id="input-courseId">
                        <option value="">Select Course</option>
                        ${courses.map(c => `<option value="${c.id}" ${isEdit && enrollment.courseId === c.id ? 'selected' : ''}>${this._esc(c.code + ' — ' + c.name)}</option>`).join('')}
                    </select>
                    <span class="form-error" id="error-courseId"></span>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Enrollment Date</label>
                        <input type="date" class="form-input" name="enrollDate" id="input-enrollDate" 
                               value="${isEdit ? enrollment.enrollDate : new Date().toISOString().split('T')[0]}">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Grade</label>
                        <select class="form-select" name="grade" id="input-grade">
                            <option value="Pending" ${isEdit && enrollment.grade === 'Pending' ? 'selected' : ''}>Pending</option>
                            <option value="A+" ${isEdit && enrollment.grade === 'A+' ? 'selected' : ''}>A+</option>
                            <option value="A" ${isEdit && enrollment.grade === 'A' ? 'selected' : ''}>A</option>
                            <option value="A-" ${isEdit && enrollment.grade === 'A-' ? 'selected' : ''}>A-</option>
                            <option value="B+" ${isEdit && enrollment.grade === 'B+' ? 'selected' : ''}>B+</option>
                            <option value="B" ${isEdit && enrollment.grade === 'B' ? 'selected' : ''}>B</option>
                            <option value="B-" ${isEdit && enrollment.grade === 'B-' ? 'selected' : ''}>B-</option>
                            <option value="C+" ${isEdit && enrollment.grade === 'C+' ? 'selected' : ''}>C+</option>
                            <option value="C" ${isEdit && enrollment.grade === 'C' ? 'selected' : ''}>C</option>
                            <option value="C-" ${isEdit && enrollment.grade === 'C-' ? 'selected' : ''}>C-</option>
                            <option value="D" ${isEdit && enrollment.grade === 'D' ? 'selected' : ''}>D</option>
                            <option value="F" ${isEdit && enrollment.grade === 'F' ? 'selected' : ''}>F</option>
                        </select>
                    </div>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-outline" id="form-cancel">Cancel</button>
                    <button type="submit" class="btn btn-primary">${isEdit ? 'Update Enrollment' : 'Enroll Student'}</button>
                </div>
            </form>
        `;
    },

    // --- Student Table Row ---
    studentRow(student, dept) {
        const initials = (student.firstName[0] + student.lastName[0]).toUpperCase();
        const gpaClass = student.gpa >= 3.5 ? 'gpa-high' : student.gpa >= 2.5 ? 'gpa-mid' : 'gpa-low';
        return `
            <tr data-id="${student.id}">
                <td>
                    <label class="checkbox-wrapper">
                        <input type="checkbox" class="student-checkbox" value="${student.id}">
                        <span class="checkbox-custom"></span>
                    </label>
                </td>
                <td><span style="font-weight:600;color:var(--accent-blue)">#${String(student.id).padStart(4, '0')}</span></td>
                <td>
                    <div class="student-name-cell">
                        <div class="student-table-avatar">${initials}</div>
                        <div>
                            <div style="font-weight:600">${this._esc(student.firstName)} ${this._esc(student.lastName)}</div>
                            <div style="font-size:var(--font-xs);color:var(--text-muted)">${this._esc(student.email)}</div>
                        </div>
                    </div>
                </td>
                <td>${this._esc(student.email)}</td>
                <td>${dept ? this._esc(dept.name) : '—'}</td>
                <td><span class="gpa-badge ${gpaClass}">${student.gpa.toFixed(2)}</span></td>
                <td><span class="status-badge status-${student.status}">${student.status}</span></td>
                <td>
                    <div class="table-actions">
                        <button class="btn-icon edit-btn" data-action="edit-student" data-id="${student.id}" title="Edit student">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                        </button>
                        <button class="btn-icon delete-btn" data-action="delete-student" data-id="${student.id}" title="Delete student">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3 6 5 6 21 6"/>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                                <line x1="10" y1="11" x2="10" y2="17"/>
                                <line x1="14" y1="11" x2="14" y2="17"/>
                            </svg>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    },

    // --- Course Table Row ---
    courseRow(course, dept) {
        return `
            <tr data-id="${course.id}">
                <td><span style="font-weight:600;color:var(--accent-blue)">${this._esc(course.code)}</span></td>
                <td style="font-weight:500">${this._esc(course.name)}</td>
                <td>${dept ? this._esc(dept.name) : '—'}</td>
                <td><span class="gpa-badge gpa-mid">${course.credits}</span></td>
                <td>${this._esc(course.instructor || '—')}</td>
                <td>
                    <div class="table-actions">
                        <button class="btn-icon edit-btn" data-action="edit-course" data-id="${course.id}" title="Edit course">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                        </button>
                        <button class="btn-icon delete-btn" data-action="delete-course" data-id="${course.id}" title="Delete course">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3 6 5 6 21 6"/>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                            </svg>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    },

    // --- Enrollment Table Row ---
    enrollmentRow(enrollment, student, course) {
        const studentName = student ? `${student.firstName} ${student.lastName}` : 'Unknown';
        const courseName = course ? `${course.code} — ${course.name}` : 'Unknown';
        const gradeClass = this._getGradeClass(enrollment.grade);
        return `
            <tr data-id="${enrollment.id}">
                <td><span style="font-weight:600;color:var(--accent-blue)">#${String(enrollment.id).padStart(4, '0')}</span></td>
                <td style="font-weight:500">${this._esc(studentName)}</td>
                <td>${this._esc(courseName)}</td>
                <td>${enrollment.enrollDate}</td>
                <td><span class="grade-badge ${gradeClass}">${enrollment.grade}</span></td>
                <td>
                    <div class="table-actions">
                        <button class="btn-icon edit-btn" data-action="edit-enrollment" data-id="${enrollment.id}" title="Edit enrollment">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                        </button>
                        <button class="btn-icon delete-btn" data-action="delete-enrollment" data-id="${enrollment.id}" title="Delete enrollment">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3 6 5 6 21 6"/>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                            </svg>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    },

    // --- Department Card ---
    departmentCard(dept, studentCount, courseCount) {
        return `
            <div class="dept-card" data-id="${dept.id}">
                <div class="dept-card-header">
                    <div class="dept-card-title">${this._esc(dept.name)}</div>
                    <div class="dept-card-actions">
                        <button class="btn-icon edit-btn" data-action="edit-department" data-id="${dept.id}" title="Edit department">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                        </button>
                        <button class="btn-icon delete-btn" data-action="delete-department" data-id="${dept.id}" title="Delete department">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3 6 5 6 21 6"/>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                            </svg>
                        </button>
                    </div>
                </div>
                <div class="dept-card-code">${this._esc(dept.code)}</div>
                <div class="dept-card-head">${dept.head ? 'Head: ' + this._esc(dept.head) : ''}</div>
                <div class="dept-card-stats">
                    <div class="dept-stat">
                        <span class="dept-stat-value">${studentCount}</span>
                        <span class="dept-stat-label">Students</span>
                    </div>
                    <div class="dept-stat">
                        <span class="dept-stat-value">${courseCount}</span>
                        <span class="dept-stat-label">Courses</span>
                    </div>
                </div>
            </div>
        `;
    },

    // --- Recent Student Item ---
    recentStudentItem(student, dept) {
        const initials = (student.firstName[0] + student.lastName[0]).toUpperCase();
        return `
            <div class="recent-item">
                <div class="recent-avatar">${initials}</div>
                <div class="recent-info">
                    <div class="recent-name">${this._esc(student.firstName)} ${this._esc(student.lastName)}</div>
                    <div class="recent-detail">${dept ? this._esc(dept.name) : '—'} • GPA: ${student.gpa.toFixed(2)}</div>
                </div>
                <span class="status-badge status-${student.status}">${student.status}</span>
            </div>
        `;
    },

    // --- Helpers ---
    _esc(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    },

    _getGradeClass(grade) {
        if (!grade || grade === 'Pending') return 'grade-pending';
        if (grade.startsWith('A')) return 'grade-a';
        if (grade.startsWith('B')) return 'grade-b';
        if (grade.startsWith('C')) return 'grade-c';
        if (grade.startsWith('D')) return 'grade-d';
        return 'grade-f';
    }
};


// ===== APPLICATION CONTROLLER =====
const App = {
    state: {
        currentSection: 'dashboard',
        currentModal: null,
        editingId: null,
        deleteCallback: null,
        studentPage: 1,
        studentsPerPage: 8,
        sortField: 'name',
        sortDir: 'asc'
    },

    // --- Initialization ---
    init() {
        Store.init();
        this.cacheDom();
        this.bindEvents();
        this.renderDashboard();
        this.navigateTo('dashboard');
        this._applyTheme();
    },

    cacheDom() {
        this.dom = {
            sidebar: document.getElementById('sidebar'),
            menuToggle: document.getElementById('menu-toggle'),
            navItems: document.querySelectorAll('.nav-item'),
            sections: document.querySelectorAll('.content-section'),
            modalOverlay: document.getElementById('modal-overlay'),
            modal: document.getElementById('modal'),
            modalTitle: document.getElementById('modal-title'),
            modalBody: document.getElementById('modal-body'),
            modalClose: document.getElementById('modal-close'),
            confirmOverlay: document.getElementById('confirm-overlay'),
            confirmTitle: document.getElementById('confirm-title'),
            confirmMessage: document.getElementById('confirm-message'),
            confirmCancel: document.getElementById('confirm-cancel'),
            confirmDelete: document.getElementById('confirm-delete'),
            toastContainer: document.getElementById('toast-container'),
            themeToggle: document.getElementById('theme-toggle'),
            globalSearch: document.getElementById('global-search'),
            // Dashboard
            totalStudents: document.getElementById('total-students'),
            totalDepartments: document.getElementById('total-departments'),
            totalCourses: document.getElementById('total-courses'),
            totalEnrollments: document.getElementById('total-enrollments'),
            recentStudentsList: document.getElementById('recent-students-list'),
            deptChart: document.getElementById('dept-chart'),
            // Students
            studentSearch: document.getElementById('student-search'),
            filterDepartment: document.getElementById('filter-department'),
            filterStatus: document.getElementById('filter-status'),
            sortStudents: document.getElementById('sort-students'),
            studentsTbody: document.getElementById('students-tbody'),
            studentsEmpty: document.getElementById('students-empty'),
            studentsTable: document.getElementById('students-table'),
            studentsPagination: document.getElementById('students-pagination'),
            selectAllStudents: document.getElementById('select-all-students'),
            // Courses
            coursesTbody: document.getElementById('courses-tbody'),
            coursesEmpty: document.getElementById('courses-empty'),
            coursesTable: document.getElementById('courses-table'),
            // Enrollments
            enrollmentsTbody: document.getElementById('enrollments-tbody'),
            enrollmentsEmpty: document.getElementById('enrollments-empty'),
            enrollmentsTable: document.getElementById('enrollments-table'),
            // Departments
            departmentsGrid: document.getElementById('departments-grid')
        };
    },

    // --- Event Binding ---
    bindEvents() {
        // Navigation
        this.dom.navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigateTo(item.dataset.section);
            });
        });

        // Mobile menu
        this.dom.menuToggle.addEventListener('click', () => {
            this.dom.sidebar.classList.toggle('open');
        });

        // Close sidebar on section click (mobile)
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 && this.dom.sidebar.classList.contains('open') && 
                !this.dom.sidebar.contains(e.target) && e.target !== this.dom.menuToggle) {
                this.dom.sidebar.classList.remove('open');
            }
        });

        // Modal
        this.dom.modalClose.addEventListener('click', () => this.closeModal());
        this.dom.modalOverlay.addEventListener('click', (e) => {
            if (e.target === this.dom.modalOverlay) this.closeModal();
        });

        // Confirm dialog
        this.dom.confirmCancel.addEventListener('click', () => this.closeConfirm());
        this.dom.confirmDelete.addEventListener('click', () => {
            if (this.state.deleteCallback) this.state.deleteCallback();
            this.closeConfirm();
        });

        // Theme toggle
        this.dom.themeToggle.addEventListener('click', () => this.toggleTheme());

        // Global search
        this.dom.globalSearch.addEventListener('input', (e) => this.handleGlobalSearch(e.target.value));

        // Student buttons
        document.getElementById('btn-add-student').addEventListener('click', () => this.openStudentForm());
        document.getElementById('btn-add-student-empty').addEventListener('click', () => this.openStudentForm());
        document.getElementById('btn-quick-add').addEventListener('click', () => {
            this.navigateTo('students');
            setTimeout(() => this.openStudentForm(), 300);
        });
        document.getElementById('view-all-students').addEventListener('click', (e) => {
            e.preventDefault();
            this.navigateTo('students');
        });
        document.getElementById('btn-export-students').addEventListener('click', () => this.exportStudents());

        // Student filters
        this.dom.studentSearch.addEventListener('input', () => this.renderStudents());
        this.dom.filterDepartment.addEventListener('change', () => { this.state.studentPage = 1; this.renderStudents(); });
        this.dom.filterStatus.addEventListener('change', () => { this.state.studentPage = 1; this.renderStudents(); });
        this.dom.sortStudents.addEventListener('change', () => this.renderStudents());

        // Select all
        this.dom.selectAllStudents.addEventListener('change', (e) => {
            document.querySelectorAll('.student-checkbox').forEach(cb => cb.checked = e.target.checked);
        });

        // Table header sorting
        document.querySelectorAll('.sortable').forEach(th => {
            th.addEventListener('click', () => {
                const field = th.dataset.sort;
                if (this.state.sortField === field) {
                    this.state.sortDir = this.state.sortDir === 'asc' ? 'desc' : 'asc';
                } else {
                    this.state.sortField = field;
                    this.state.sortDir = 'asc';
                }
                // Update sort select
                if (field === 'name') {
                    this.dom.sortStudents.value = `name-${this.state.sortDir}`;
                } else if (field === 'gpa') {
                    this.dom.sortStudents.value = `gpa-${this.state.sortDir}`;
                }
                this.renderStudents();
            });
        });

        // Department buttons
        document.getElementById('btn-add-department').addEventListener('click', () => this.openDepartmentForm());
        document.getElementById('btn-add-dept-empty').addEventListener('click', () => this.openDepartmentForm());

        // Course buttons
        document.getElementById('btn-add-course').addEventListener('click', () => this.openCourseForm());
        document.getElementById('btn-add-course-empty').addEventListener('click', () => this.openCourseForm());

        // Enrollment buttons
        document.getElementById('btn-add-enrollment').addEventListener('click', () => this.openEnrollmentForm());
        document.getElementById('btn-add-enrollment-empty').addEventListener('click', () => this.openEnrollmentForm());

        // Delegated table/card action clicks
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-action]');
            if (!btn) return;
            const action = btn.dataset.action;
            const id = parseInt(btn.dataset.id);
            this.handleAction(action, id);
        });

        // Keyboard: Escape to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (this.dom.confirmOverlay.classList.contains('active')) {
                    this.closeConfirm();
                } else if (this.dom.modalOverlay.classList.contains('active')) {
                    this.closeModal();
                }
            }
        });
    },

    // --- Navigation ---
    navigateTo(section) {
        this.state.currentSection = section;

        // Update nav
        this.dom.navItems.forEach(item => {
            item.classList.toggle('active', item.dataset.section === section);
        });

        // Update sections
        this.dom.sections.forEach(sec => {
            sec.classList.toggle('active', sec.id === `section-${section}`);
        });

        // Render section content
        switch (section) {
            case 'dashboard': this.renderDashboard(); break;
            case 'students': this.renderStudents(); break;
            case 'departments': this.renderDepartments(); break;
            case 'courses': this.renderCourses(); break;
            case 'enrollments': this.renderEnrollments(); break;
        }

        // Close mobile sidebar
        this.dom.sidebar.classList.remove('open');
    },

    // --- Action Router ---
    handleAction(action, id) {
        switch (action) {
            case 'edit-student': this.openStudentForm(id); break;
            case 'delete-student': this.confirmDelete('student', id); break;
            case 'edit-department': this.openDepartmentForm(id); break;
            case 'delete-department': this.confirmDelete('department', id); break;
            case 'edit-course': this.openCourseForm(id); break;
            case 'delete-course': this.confirmDelete('course', id); break;
            case 'edit-enrollment': this.openEnrollmentForm(id); break;
            case 'delete-enrollment': this.confirmDelete('enrollment', id); break;
        }
    },

    // ===== DASHBOARD =====
    renderDashboard() {
        const students = Store.getAll('students');
        const departments = Store.getAll('departments');
        const courses = Store.getAll('courses');
        const enrollments = Store.getAll('enrollments');

        // Animate counters
        this._animateCount(this.dom.totalStudents, students.length);
        this._animateCount(this.dom.totalDepartments, departments.length);
        this._animateCount(this.dom.totalCourses, courses.length);
        this._animateCount(this.dom.totalEnrollments, enrollments.length);

        // Recent students
        const recent = [...students].sort((a, b) => b.id - a.id).slice(0, 5);
        if (recent.length > 0) {
            this.dom.recentStudentsList.innerHTML = recent.map(s => {
                const dept = Store.getById('departments', s.departmentId);
                return Views.recentStudentItem(s, dept);
            }).join('');
        } else {
            this.dom.recentStudentsList.innerHTML = '<p class="empty-state-text">No students yet. Add your first student!</p>';
        }

        // Department chart
        if (departments.length > 0) {
            const maxStudents = Math.max(1, ...departments.map(d => 
                Store.query('students', s => s.departmentId === d.id).length
            ));

            this.dom.deptChart.innerHTML = departments.map((d, i) => {
                const count = Store.query('students', s => s.departmentId === d.id).length;
                const percent = Math.max(5, (count / maxStudents) * 100);
                const barClass = `chart-bar-${(i % 5) + 1}`;
                return `
                    <div class="chart-bar-row">
                        <span class="chart-bar-label" title="${Views._esc(d.name)}">${Views._esc(d.name)}</span>
                        <div class="chart-bar-track">
                            <div class="chart-bar-fill ${barClass}" style="width:${percent}%">${count}</div>
                        </div>
                    </div>
                `;
            }).join('');
        } else {
            this.dom.deptChart.innerHTML = '<p class="empty-state-text">Add departments and students to see distribution.</p>';
        }

        // Populate department filter
        this.dom.filterDepartment.innerHTML = '<option value="">All Departments</option>' +
            departments.map(d => `<option value="${d.id}">${Views._esc(d.name)}</option>`).join('');
    },

    // ===== STUDENTS =====
    renderStudents() {
        let students = Store.getAll('students');
        const departments = Store.getAll('departments');

        // Search filter
        const search = this.dom.studentSearch.value.toLowerCase().trim();
        if (search) {
            students = students.filter(s =>
                s.firstName.toLowerCase().includes(search) ||
                s.lastName.toLowerCase().includes(search) ||
                s.email.toLowerCase().includes(search) ||
                String(s.id).includes(search)
            );
        }

        // Department filter
        const deptFilter = this.dom.filterDepartment.value;
        if (deptFilter) {
            students = students.filter(s => s.departmentId === parseInt(deptFilter));
        }

        // Status filter
        const statusFilter = this.dom.filterStatus.value;
        if (statusFilter) {
            students = students.filter(s => s.status === statusFilter);
        }

        // Sort
        const sortVal = this.dom.sortStudents.value;
        const [sortField, sortDir] = sortVal.split('-');
        students.sort((a, b) => {
            let cmp = 0;
            switch (sortField) {
                case 'name':
                    cmp = (a.lastName + a.firstName).localeCompare(b.lastName + b.firstName);
                    break;
                case 'date':
                    cmp = new Date(a.enrollDate) - new Date(b.enrollDate);
                    break;
                case 'gpa':
                    cmp = a.gpa - b.gpa;
                    break;
            }
            return sortDir === 'desc' ? -cmp : cmp;
        });

        // Pagination
        const total = students.length;
        const totalPages = Math.ceil(total / this.state.studentsPerPage);
        if (this.state.studentPage > totalPages) this.state.studentPage = Math.max(1, totalPages);
        const start = (this.state.studentPage - 1) * this.state.studentsPerPage;
        const paged = students.slice(start, start + this.state.studentsPerPage);

        // Toggle empty state
        if (total === 0) {
            this.dom.studentsTable.style.display = 'none';
            this.dom.studentsEmpty.style.display = 'flex';
            this.dom.studentsPagination.innerHTML = '';
            return;
        }

        this.dom.studentsTable.style.display = 'table';
        this.dom.studentsEmpty.style.display = 'none';

        // Render rows
        this.dom.studentsTbody.innerHTML = paged.map(s => {
            const dept = Store.getById('departments', s.departmentId);
            return Views.studentRow(s, dept);
        }).join('');

        // Render pagination
        this._renderPagination(this.dom.studentsPagination, totalPages, total);
    },

    // ===== DEPARTMENTS =====
    renderDepartments() {
        const departments = Store.getAll('departments');

        if (departments.length === 0) {
            this.dom.departmentsGrid.innerHTML = `
                <div class="empty-state">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="64" height="64">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                        <polyline points="9 22 9 12 15 12 15 22"/>
                    </svg>
                    <h3>No departments yet</h3>
                    <p>Create departments to organize your students.</p>
                    <button class="btn btn-primary" id="btn-add-dept-empty-2" onclick="App.openDepartmentForm()">Add Department</button>
                </div>
            `;
            return;
        }

        this.dom.departmentsGrid.innerHTML = departments.map(d => {
            const studentCount = Store.query('students', s => s.departmentId === d.id).length;
            const courseCount = Store.query('courses', c => c.departmentId === d.id).length;
            return Views.departmentCard(d, studentCount, courseCount);
        }).join('');
    },

    // ===== COURSES =====
    renderCourses() {
        const courses = Store.getAll('courses');

        if (courses.length === 0) {
            this.dom.coursesTable.style.display = 'none';
            this.dom.coursesEmpty.style.display = 'flex';
            return;
        }

        this.dom.coursesTable.style.display = 'table';
        this.dom.coursesEmpty.style.display = 'none';

        this.dom.coursesTbody.innerHTML = courses.map(c => {
            const dept = Store.getById('departments', c.departmentId);
            return Views.courseRow(c, dept);
        }).join('');
    },

    // ===== ENROLLMENTS =====
    renderEnrollments() {
        const enrollments = Store.getAll('enrollments');

        if (enrollments.length === 0) {
            this.dom.enrollmentsTable.style.display = 'none';
            this.dom.enrollmentsEmpty.style.display = 'flex';
            return;
        }

        this.dom.enrollmentsTable.style.display = 'table';
        this.dom.enrollmentsEmpty.style.display = 'none';

        this.dom.enrollmentsTbody.innerHTML = enrollments.map(e => {
            const student = Store.getById('students', e.studentId);
            const course = Store.getById('courses', e.courseId);
            return Views.enrollmentRow(e, student, course);
        }).join('');
    },

    // ===== MODAL & FORMS =====
    openModal(title, content) {
        this.dom.modalTitle.textContent = title;
        this.dom.modalBody.innerHTML = content;
        this.dom.modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Bind cancel button
        const cancelBtn = document.getElementById('form-cancel');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => this.closeModal());
        }

        // Focus first input
        setTimeout(() => {
            const firstInput = this.dom.modalBody.querySelector('input, select');
            if (firstInput) firstInput.focus();
        }, 300);
    },

    closeModal() {
        this.dom.modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
        this.state.editingId = null;
        this.state.currentModal = null;
    },

    // --- Student Form ---
    openStudentForm(id = null) {
        const departments = Store.getAll('departments');
        const student = id ? Store.getById('students', id) : null;
        this.state.editingId = id;
        this.state.currentModal = 'student';

        const title = id ? 'Edit Student' : 'Add New Student';
        this.openModal(title, Views.studentForm(student, departments));

        document.getElementById('student-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveStudent();
        });
    },

    saveStudent() {
        const form = document.getElementById('student-form');
        const data = {
            firstName: form.firstName.value.trim(),
            lastName: form.lastName.value.trim(),
            email: form.email.value.trim(),
            phone: form.phone.value.trim(),
            dob: form.dob.value,
            departmentId: parseInt(form.departmentId.value) || 0,
            gpa: parseFloat(form.gpa.value) || 0,
            status: form.status.value,
            enrollDate: form.enrollDate.value,
            address: form.address.value.trim()
        };

        // Validate
        const { isValid, errors } = Validator.validate([
            { name: 'firstName', value: data.firstName, label: 'First name', rules: ['required', { type: 'minLength', args: ['First name', 2] }] },
            { name: 'lastName', value: data.lastName, label: 'Last name', rules: ['required', { type: 'minLength', args: ['Last name', 2] }] },
            { name: 'email', value: data.email, label: 'Email', rules: ['required', 'email', { type: 'uniqueEmail', args: ['students', this.state.editingId] }] },
            { name: 'departmentId', value: data.departmentId, label: 'Department', rules: ['required'] },
            { name: 'gpa', value: data.gpa, label: 'GPA', rules: ['gpa'] },
            { name: 'status', value: data.status, label: 'Status', rules: ['required'] }
        ]);

        this._showFormErrors(errors);
        if (!isValid) return;

        if (this.state.editingId) {
            Store.update('students', this.state.editingId, data);
            this.showToast('Student updated successfully', 'success');
        } else {
            Store.create('students', data);
            this.showToast('Student added successfully', 'success');
        }

        this.closeModal();
        this.renderStudents();
        this.renderDashboard();
    },

    // --- Department Form ---
    openDepartmentForm(id = null) {
        const dept = id ? Store.getById('departments', id) : null;
        this.state.editingId = id;
        this.state.currentModal = 'department';

        const title = id ? 'Edit Department' : 'Add New Department';
        this.openModal(title, Views.departmentForm(dept));

        document.getElementById('department-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveDepartment();
        });
    },

    saveDepartment() {
        const form = document.getElementById('department-form');
        const data = {
            name: form.name.value.trim(),
            code: form.code.value.trim().toUpperCase(),
            head: form.head.value.trim(),
            phone: form.phone.value.trim(),
            email: form.email.value.trim(),
            description: form.description.value.trim()
        };

        const { isValid, errors } = Validator.validate([
            { name: 'name', value: data.name, label: 'Department name', rules: ['required', { type: 'minLength', args: ['Department name', 2] }] },
            { name: 'code', value: data.code, label: 'Code', rules: ['required', { type: 'uniqueCode', args: ['departments', this.state.editingId] }] },
            { name: 'email', value: data.email, label: 'Email', rules: data.email ? ['email'] : [] },
            { name: 'phone', value: data.phone, label: 'Phone', rules: data.phone ? ['phone'] : [] }
        ]);

        this._showFormErrors(errors);
        if (!isValid) return;

        if (this.state.editingId) {
            Store.update('departments', this.state.editingId, data);
            this.showToast('Department updated successfully', 'success');
        } else {
            Store.create('departments', data);
            this.showToast('Department added successfully', 'success');
        }

        this.closeModal();
        this.renderDepartments();
        this.renderDashboard();
    },

    // --- Course Form ---
    openCourseForm(id = null) {
        const departments = Store.getAll('departments');
        const course = id ? Store.getById('courses', id) : null;
        this.state.editingId = id;
        this.state.currentModal = 'course';

        const title = id ? 'Edit Course' : 'Add New Course';
        this.openModal(title, Views.courseForm(course, departments));

        document.getElementById('course-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveCourse();
        });
    },

    saveCourse() {
        const form = document.getElementById('course-form');
        const data = {
            code: form.code.value.trim().toUpperCase(),
            name: form.name.value.trim(),
            departmentId: parseInt(form.departmentId.value) || 0,
            credits: parseInt(form.credits.value) || 0,
            instructor: form.instructor.value.trim()
        };

        const { isValid, errors } = Validator.validate([
            { name: 'code', value: data.code, label: 'Course code', rules: ['required', { type: 'uniqueCode', args: ['courses', this.state.editingId] }] },
            { name: 'name', value: data.name, label: 'Course name', rules: ['required', { type: 'minLength', args: ['Course name', 3] }] },
            { name: 'departmentId', value: data.departmentId, label: 'Department', rules: ['required'] },
            { name: 'credits', value: data.credits, label: 'Credits', rules: ['credits'] }
        ]);

        this._showFormErrors(errors);
        if (!isValid) return;

        if (this.state.editingId) {
            Store.update('courses', this.state.editingId, data);
            this.showToast('Course updated successfully', 'success');
        } else {
            Store.create('courses', data);
            this.showToast('Course added successfully', 'success');
        }

        this.closeModal();
        this.renderCourses();
        this.renderDashboard();
    },

    // --- Enrollment Form ---
    openEnrollmentForm(id = null) {
        const students = Store.getAll('students');
        const courses = Store.getAll('courses');
        const enrollment = id ? Store.getById('enrollments', id) : null;
        this.state.editingId = id;
        this.state.currentModal = 'enrollment';

        const title = id ? 'Edit Enrollment' : 'Enroll Student in Course';
        this.openModal(title, Views.enrollmentForm(enrollment, students, courses));

        document.getElementById('enrollment-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveEnrollment();
        });
    },

    saveEnrollment() {
        const form = document.getElementById('enrollment-form');
        const data = {
            studentId: parseInt(form.studentId.value) || 0,
            courseId: parseInt(form.courseId.value) || 0,
            enrollDate: form.enrollDate.value,
            grade: form.grade.value
        };

        const { isValid, errors } = Validator.validate([
            { name: 'studentId', value: data.studentId, label: 'Student', rules: ['required'] },
            { name: 'courseId', value: data.courseId, label: 'Course', rules: ['required'] }
        ]);

        // Check duplicate enrollment (only for new enrollments)
        if (!this.state.editingId && isValid) {
            const existing = Store.query('enrollments', e => e.studentId === data.studentId && e.courseId === data.courseId);
            if (existing.length > 0) {
                errors.courseId = 'This student is already enrolled in this course';
                this._showFormErrors(errors);
                return;
            }
        }

        this._showFormErrors(errors);
        if (!isValid) return;

        if (this.state.editingId) {
            Store.update('enrollments', this.state.editingId, data);
            this.showToast('Enrollment updated successfully', 'success');
        } else {
            Store.create('enrollments', data);
            this.showToast('Student enrolled successfully', 'success');
        }

        this.closeModal();
        this.renderEnrollments();
        this.renderDashboard();
    },

    // ===== DELETE CONFIRMATION =====
    confirmDelete(entity, id) {
        const messages = {
            student: 'Are you sure you want to delete this student? All related enrollments will also be removed.',
            department: 'Are you sure you want to delete this department? Students and courses in this department will need to be reassigned.',
            course: 'Are you sure you want to delete this course? All related enrollments will also be removed.',
            enrollment: 'Are you sure you want to remove this enrollment record?'
        };

        this.dom.confirmTitle.textContent = `Delete ${entity.charAt(0).toUpperCase() + entity.slice(1)}`;
        this.dom.confirmMessage.textContent = messages[entity];
        this.dom.confirmOverlay.classList.add('active');

        this.state.deleteCallback = () => {
            // Cascade deletes for relational integrity
            if (entity === 'student') {
                // Delete related enrollments
                const enrollments = Store.query('enrollments', e => e.studentId === id);
                enrollments.forEach(e => Store.delete('enrollments', e.id));
                Store.delete('students', id);
            } else if (entity === 'department') {
                // Note: we don't cascade delete students/courses, just the department
                Store.delete('departments', id);
            } else if (entity === 'course') {
                // Delete related enrollments
                const enrollments = Store.query('enrollments', e => e.courseId === id);
                enrollments.forEach(e => Store.delete('enrollments', e.id));
                Store.delete('courses', id);
            } else {
                Store.delete(`${entity}s`, id);
            }

            this.showToast(`${entity.charAt(0).toUpperCase() + entity.slice(1)} deleted successfully`, 'success');

            // Re-render
            switch (this.state.currentSection) {
                case 'students': this.renderStudents(); break;
                case 'departments': this.renderDepartments(); break;
                case 'courses': this.renderCourses(); break;
                case 'enrollments': this.renderEnrollments(); break;
            }
            this.renderDashboard();
        };
    },

    closeConfirm() {
        this.dom.confirmOverlay.classList.remove('active');
        this.state.deleteCallback = null;
    },

    // ===== TOAST NOTIFICATIONS =====
    showToast(message, type = 'info') {
        const icons = {
            success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
            error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
            info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
            warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
        };

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <span class="toast-icon">${icons[type]}</span>
            <span class="toast-message">${Views._esc(message)}</span>
            <button class="toast-close">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
            </button>
        `;

        this.dom.toastContainer.appendChild(toast);

        toast.querySelector('.toast-close').addEventListener('click', () => this._removeToast(toast));

        setTimeout(() => this._removeToast(toast), 4000);
    },

    _removeToast(toast) {
        if (!toast.parentNode) return;
        toast.classList.add('removing');
        setTimeout(() => toast.remove(), 300);
    },

    // ===== GLOBAL SEARCH =====
    handleGlobalSearch(query) {
        if (!query.trim()) return;

        const q = query.toLowerCase();
        // Search students
        const matchedStudents = Store.query('students', s =>
            s.firstName.toLowerCase().includes(q) ||
            s.lastName.toLowerCase().includes(q) ||
            s.email.toLowerCase().includes(q)
        );

        if (matchedStudents.length > 0) {
            this.navigateTo('students');
            this.dom.studentSearch.value = query;
            this.renderStudents();
        }
    },

    // ===== EXPORT =====
    exportStudents() {
        const students = Store.getAll('students');
        const departments = Store.getAll('departments');

        if (students.length === 0) {
            this.showToast('No students to export', 'warning');
            return;
        }

        const headers = ['ID', 'First Name', 'Last Name', 'Email', 'Phone', 'Department', 'GPA', 'Status', 'Enrollment Date'];
        const rows = students.map(s => {
            const dept = departments.find(d => d.id === s.departmentId);
            return [
                s.id, s.firstName, s.lastName, s.email, s.phone,
                dept ? dept.name : '', s.gpa, s.status, s.enrollDate
            ];
        });

        const csv = [headers, ...rows].map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `students_export_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        URL.revokeObjectURL(url);

        this.showToast(`Exported ${students.length} students to CSV`, 'success');
    },

    // ===== THEME =====
    toggleTheme() {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        localStorage.setItem('sms_theme', isLight ? 'light' : 'dark');
    },

    _applyTheme() {
        const theme = localStorage.getItem('sms_theme');
        if (theme === 'light') {
            document.body.classList.add('light-theme');
        }
    },

    // ===== HELPERS =====
    _showFormErrors(errors) {
        // Clear existing
        document.querySelectorAll('.form-error').forEach(el => {
            el.classList.remove('visible');
            el.textContent = '';
        });
        document.querySelectorAll('.form-input.error, .form-select.error').forEach(el => {
            el.classList.remove('error');
        });

        // Show new errors
        Object.entries(errors).forEach(([field, msg]) => {
            const errorEl = document.getElementById(`error-${field}`);
            const inputEl = document.getElementById(`input-${field}`);
            if (errorEl) {
                errorEl.textContent = msg;
                errorEl.classList.add('visible');
            }
            if (inputEl) {
                inputEl.classList.add('error');
            }
        });
    },

    _animateCount(el, target) {
        const current = parseInt(el.textContent) || 0;
        if (current === target) return;

        const duration = 600;
        const steps = 30;
        const increment = (target - current) / steps;
        let step = 0;

        const timer = setInterval(() => {
            step++;
            el.textContent = Math.round(current + increment * step);
            if (step >= steps) {
                el.textContent = target;
                clearInterval(timer);
            }
        }, duration / steps);
    },

    _renderPagination(container, totalPages, totalItems) {
        if (totalPages <= 1) {
            container.innerHTML = `<span class="pagination-info">Showing all ${totalItems} results</span>`;
            return;
        }

        const current = this.state.studentPage;
        let html = '';

        // Prev button
        html += `<button class="pagination-btn" ${current === 1 ? 'disabled' : ''} onclick="App.goToPage(${current - 1})">← Prev</button>`;

        // Page numbers
        const range = 2;
        for (let i = 1; i <= totalPages; i++) {
            if (i === 1 || i === totalPages || (i >= current - range && i <= current + range)) {
                html += `<button class="pagination-btn ${i === current ? 'active' : ''}" onclick="App.goToPage(${i})">${i}</button>`;
            } else if (i === current - range - 1 || i === current + range + 1) {
                html += `<span class="pagination-info">…</span>`;
            }
        }

        // Next button
        html += `<button class="pagination-btn" ${current === totalPages ? 'disabled' : ''} onclick="App.goToPage(${current + 1})">Next →</button>`;

        // Info
        const start = (current - 1) * this.state.studentsPerPage + 1;
        const end = Math.min(current * this.state.studentsPerPage, totalItems);
        html += `<span class="pagination-info">Showing ${start}–${end} of ${totalItems}</span>`;

        container.innerHTML = html;
    },

    goToPage(page) {
        this.state.studentPage = page;
        this.renderStudents();
        // Scroll to top of table
        this.dom.studentsTable.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
};


// ===== BOOT =====
document.addEventListener('DOMContentLoaded', () => App.init());
