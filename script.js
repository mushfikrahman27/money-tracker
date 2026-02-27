document.addEventListener('DOMContentLoaded', () => {
    const now = new Date();

    // Unified Profile & State Object for downstream consumption (BAG-2 Core)
    window.Arcane = {
        Profile: JSON.parse(localStorage.getItem('Arcane_Profile')) || {
            userMode: localStorage.getItem('arcane_user_mode') || 'guest',
            usageType: localStorage.getItem('arcane_context') || 'personal',
            currency: localStorage.getItem('arcane_currency') || 'BDT',
            activeMonth: now.getMonth(),
            activeYear: now.getFullYear(),
            hasOnboarded: localStorage.getItem('arcane_onboarded') === 'true',
            activeLanguage: localStorage.getItem('arcane_language') || 'en',
            userName: localStorage.getItem('arcane_user_name') || '',
            loginType: 'guest'
        },
        Data: {
            income: JSON.parse(localStorage.getItem('Arcane_Income')) || [],
            expense: JSON.parse(localStorage.getItem('Arcane_Expense')) || [],
            budgets: JSON.parse(localStorage.getItem('Arcane_Budgets')) || {} // Format: { "MM-YYYY-Category": { amount, note } }
        }
    };

    const AppProfile = window.Arcane.Profile;
    const saveProfile = () => localStorage.setItem('Arcane_Profile', JSON.stringify(AppProfile));

    const translations = {
        en: {
            brand: "Arcane",
            status_active: "Companion Active",
            hero_subtitle: "Track your income and expenses in one simple place.",
            start_tracking: "Start Tracking",
            data_safe: "Your data is saved on this device.",
            sign_in: "Sign in",
            guest_login: "Guest Login",
            create_account: "Sign in / Create Account",
            username: "Username",
            name: "Name",
            email: "Email",
            password: "Password",
            guest_desc: "Enter a username to start your local session.",
            account_desc: "Secure your data with an email account.",
            placeholder_username: "Enter your name",
            placeholder_name: "Your Name",
            placeholder_email: "email@example.com",
            placeholder_password: "••••••••",
            sign_up_btn: "Create Account",
            logout: "Logout",
            greeting: "Hi",
            home: "Home",
            home_subtitle: "Here's your financial overview.",
            auth_login_desc: "Welcome back. Sign in to continue.",
            no_account: "Don't have an account?",
            create_account_link: "Create one",
            have_account: "Already have an account?",
            sign_in_link: "Sign in",
            guest_login_secondary: "Continue as Guest",
            confirm_password: "Confirm Password",
            migration_prompt: "We found existing data. Import it into your new account?",
            err_username_required: "Please enter a username.",
            err_password_required: "Please enter a password.",
            err_passwords_no_match: "Passwords don't match.",
            err_username_taken: "That username is already taken.",
            err_invalid_credentials: "Incorrect username or password.",
            err_short_password: "Password must be at least 6 characters.",
            session_welcome: "Welcome back,",
            account_created: "Account created! Welcome to Arcane.",
            onboard_context: "How will you use this app?",
            personal: "Personal",
            business: "Business",
            next: "Next",
            onboard_currency: "Select your currency.",
            dollar: "Dollar",
            euro: "Euro",
            pound: "Pound",
            taka: "Taka",
            onboard_income_intro: "Next, you will add your income.",
            onboard_income_desc: "To give you clarity, Arcane needs to understand your baseline.",
            income: "Income",
            expenses: "Expenses",
            budgets: "Budgets",
            analytics: "Analytics",
            monthly_income: "Monthly Income",
            add_income: "Add Income",
            history: "History",
            total_income: "Total Income",
            total_expense: "Total Expense",
            remaining: "Remaining",
            balance_warning: "You have exceeded your income for this month.",
            add_expense: "Add Expense",
            income_required_title: "Income Required",
            income_required_desc: "Please add your income before tracking expenses.",
            add_income_now: "Add Income Now",
            allocated: "Allocated",
            budget_warning: "Warning: Your total budget exceeds your monthly income.",
            set_budget: "Set Budget",
            category_tracking: "Category Tracking",
            no_budgets_title: "No budgets set for this month",
            no_budgets_desc: "Take control of your spending by setting category limits.",
            data_insight_pending: "Data Insight Pending",
            ana_income_help: "Please add your monthly income to unlock savings analysis and smart trends.",
            go_to_income: "Go to Income",
            savings: "Savings",
            savings_rate: "Savings Rate",
            expense_breakdown: "Expense Breakdown",
            spending_trend: "Spending Trend",
            budget_performance: "Budget Performance",
            smart_insights: "Smart Insights",
            amount: "Amount",
            source: "Source",
            date: "Date",
            note: "Note (Optional)",
            salary: "Salary",
            freelance: "Freelance",
            other: "Other",
            cancel: "Cancel",
            save_entry: "Save Entry",
            keep_progress_title: "Keep your progress?",
            keep_progress_desc: "You have existing guest data. Would you like to merge it into your new account, or start completely fresh?",
            btn_migrate: "Keep Existing Data",
            btn_clear: "Clear & Start Fresh",
            category: "Category",
            food: "Food 🍔",
            transport: "Transport 🚗",
            bills: "Bills 💡",
            shopping: "Shopping 🛍",
            others: "Others ✨",
            save_expense: "Save Expense",
            set_budget_title: "Set Category Budget",
            monthly_limit: "Monthly Limit",
            placeholder_budget_note: "What's this budget for?",
            save_budget: "Save Budget",
            footer_text: "&copy; 2026 Arcane Finance. Your data, your peace.",
            placeholder_amount: "0.00",
            placeholder_note: "What was this for?",
            no_income_msg: "No income recorded for this month.",
            no_expenses_msg: "No expenses recorded yet.",
            no_trend_msg: "No spending data to plot.",
            february_2026: "February 2026", // Dynamic fallback
            setup_complete: "Setup Complete! Welcome to Arcane.",
            income_added: "Income entry saved.",
            expense_added: "Expense entry saved.",
            budget_saved: "Budget limit updated.",
            entry_deleted: "Entry deleted successfully.",
            status_safe: "Safe",
            status_danger: "Over-Budget",
            status_near_limit: "Near Limit",
            status_approaching: "Approaching",
            status_no_limit: "No Limit",
            spent: "Spent",
            rem: "Rem.",
            insight_savings_high: "Amazing! You saved {rate}% of your income this month.",
            insight_savings_ok: "You've saved {rate}% of your income. Keep it up!",
            insight_overspend: "Your spending has exceeded your income this month.",
            insight_top_category: "{category} is your highest expense, taking up {rate}% of total spending.",
            insight_over_budgets: "You are over budget in {count} categories.",
            toast_budget_updated: "Budget updated",
            toast_budget_set: "Budget strictly set",
            toast_income_updated: "Income updated",
            toast_income_saved: "Income saved",
            toast_expense_updated: "Expense updated",
            toast_expense_saved: "Expense saved",
            error_valid_amount: "Please enter a valid amount (> 0)",
            error_budget_exists: "A budget for {category} already exists this month.",
            error_enter_amount: "Please enter an amount",
            error_date_mismatch: "Date must match current month",
            confirm_delete: "Are you sure you want to delete this entry?",
            edit_income: "Edit Income",
            edit_expense: "Edit Expense",
            edit_budget: "Edit Budget",
            update_entry: "Update Entry",
            budget_title_disabled: "Add income first to set a budget"
        },
        bn: {
            brand: "আর্কেন",
            status_active: "কম্প্যানিয়ন সক্রিয়",
            hero_subtitle: "আপনার আয় এবং ব্যয় এক সহজ জায়গায় ট্র্যাক করুন।",
            start_tracking: "তালিকাবদ্ধ করা শুরু করুন",
            data_safe: "আপনার তথ্য এই ডিভাইসেই সংরক্ষিত আছে।",
            home_subtitle: "আপনার আর্থিক সংক্ষিপ্ত বিবরণ।",
            sign_in: "সাইন ইন করুন",
            guest_login: "গেস্ট লগইন",
            create_account: "সাইন ইন / অ্যাকাউন্ট তৈরি করুন",
            username: "ইউজারনেম",
            name: "নাম",
            email: "ইমেইল",
            password: "পাসওয়ার্ড",
            guest_desc: "আপনার লোকাল সেশন শুরু করতে একটি ইউজারনেম লিখুন।",
            account_desc: "একটি ইমেইল অ্যাকাউন্ট দিয়ে আপনার তথ্য সুরক্ষিত করুন।",
            placeholder_username: "আপনার নাম লিখুন",
            placeholder_name: "আপনার নাম",
            placeholder_email: "email@example.com",
            placeholder_password: "••••••••",
            sign_up_btn: "অ্যাকাউন্ট তৈরি করুন",
            logout: "লগআউট",
            greeting: "হাই",
            home: "হোম",
            auth_login_desc: "আবার স্বাগতম। চালিয়ে যেতে সাইন ইন করুন।",
            no_account: "অ্যাকাউন্ট নেই?",
            create_account_link: "তৈরি করুন",
            have_account: "ইতিমধ্যে একটি অ্যাকাউন্ট আছে?",
            sign_in_link: "সাইন ইন করুন",
            guest_login_secondary: "গেস্ট হিসেবে চালিয়ে যান",
            confirm_password: "পাসওয়ার্ড নিশ্চিত করুন",
            migration_prompt: "আমরা পুরনো তথ্য পেয়েছি। নতুন অ্যাকাউন্টে আমদানি করবেন?",
            err_username_required: "ইউজারনেম লিখুন।",
            err_password_required: "পাসওয়ার্ড লিখুন।",
            err_passwords_no_match: "পাসওয়ার্ড মিলছে না।",
            err_username_taken: "এই ইউজারনেম ইতিমধ্যে নেওয়া হয়েছে।",
            err_invalid_credentials: "ভুল ইউজারনেম বা পাসওয়ার্ড।",
            err_short_password: "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।",
            session_welcome: "স্বাগতম,",
            account_created: "অ্যাকাউন্ট তৈরি হয়েছে! আর্কেনে স্বাগতম।",
            onboard_context: "আপনি এই অ্যাপটি কীভাবে ব্যবহার করবেন?",
            personal: "ব্যক্তিগত",
            business: "ব্যবসায়িক",
            next: "পরবর্তী",
            onboard_currency: "আপনার কারেন্সি নির্বাচন করুন।",
            dollar: "ডলার",
            euro: "ইউরো",
            pound: "পাউন্ড",
            taka: "টাকা",
            onboard_income_intro: "এরপর, আপনি আপনার আয় যোগ করবেন।",
            onboard_income_desc: "আপনাকে স্বচ্ছতা দিতে, আর্কেনের আপনার মূল আয় বোঝা প্রয়োজন।",
            income: "আয়",
            expenses: "ব্যয়",
            budgets: "বাজেট",
            analytics: "বিশ্লেষণ",
            monthly_income: "মাসিক আয়",
            add_income: "আয় যোগ করুন",
            history: "ইতিহাস",
            total_income: "মোট আয়",
            total_expense: "মোট ব্যয়",
            remaining: "অবশিষ্ট",
            balance_warning: "আপনি এই মাসের আয়ের চেয়ে বেশি ব্যয় করেছেন।",
            add_expense: "ব্যয় যোগ করুন",
            income_required_title: "আয় প্রয়োজন",
            income_required_desc: "ব্যয় ট্র্যাক করার আগে অনুগ্রহ করে আপনার আয় যোগ করুন।",
            add_income_now: "এখনই আয় যোগ করুন",
            allocated: "বরাদ্দকৃত",
            budget_warning: "সতর্কতা: আপনার মোট বাজেট মাসিক আয়ের চেয়ে বেশি।",
            set_budget: "বাজেট সেট করুন",
            category_tracking: "ক্যাটাগরি ট্র্যাকিং",
            no_budgets_title: "এই মাসের জন্য কোনো বাজেট সেট করা নেই",
            no_budgets_desc: "ক্যাটাগরি সীমা নির্ধারণ করে আপনার ব্যয়ের নিয়ন্ত্রণ নিন।",
            data_insight_pending: "তথ্যের অন্তর্দৃষ্টি অমীমাংসিত",
            ana_income_help: "সঞ্চয় বিশ্লেষণ এবং স্মার্ট ট্রেন্ড আনলক করতে অনুগ্রহ করে আপনার মাসিক আয় যোগ করুন।",
            go_to_income: "আয়ে যান",
            savings: "সঞ্চয়",
            savings_rate: "সঞ্চয়ের হার",
            expense_breakdown: "ব্যয়ের বিভাজন",
            spending_trend: "ব্যয়ের প্রবণতা",
            budget_performance: "বাজেট পারফরম্যান্স",
            smart_insights: "স্মার্ট অন্তর্দৃষ্টি",
            amount: "পরিমাণ",
            source: "উৎস",
            date: "তারিখ",
            note: "নোট (ঐচ্ছিক)",
            salary: "বেতন",
            freelance: "ফ্রিল্যান্স",
            other: "অন্যান্য",
            cancel: "বাতিল",
            save_entry: "এন্ট্রি সেভ করুন",
            keep_progress_title: "আপনার অগ্রগতি রাখতে চান?",
            keep_progress_desc: "আপনার বিদ্যমান গেস্ট ডেটা রয়েছে। আপনি কি এটি আপনার নতুন অ্যাকাউন্টে মার্জ করতে চান নাকি সম্পূর্ণ নতুন শুরু করতে চান?",
            btn_migrate: "বিদ্যমান তথ্য রাখুন",
            btn_clear: "মুছে ফেলুন এবং নতুন শুরু করুন",
            category: "বিভাগ",
            food: "খাদ্য 🍔",
            transport: "পরিবহন 🚗",
            bills: "বিল 💡",
            shopping: "কেনাকাটা 🛍",
            others: "অন্যান্য ✨",
            save_expense: "ব্যয় সেভ করুন",
            set_budget_title: "ক্যাটাগরি বাজেট সেট করুন",
            monthly_limit: "মাসিক সীমা",
            placeholder_budget_note: "এই বাজেটটি কিসের জন্য?",
            save_budget: "বাজেট সেভ করুন",
            footer_text: "&copy; ২০২৬ আর্কেন ফাইন্যান্স। আপনার তথ্য, আপনার শান্তি।",
            placeholder_amount: "০.০০",
            placeholder_note: "এটি কীসের জন্য ছিল?",
            no_income_msg: "এই মাসের জন্য কোনো আয় রেকর্ড করা হয়নি।",
            no_expenses_msg: "এখনও কোনো ব্যয় রেকর্ড করা হয়নি।",
            no_trend_msg: "প্লট করার জন্য কোনো ব্যয়ের তথ্য নেই।",
            february_2026: "ফেব্রুয়ারি ২০২৬",
            setup_complete: "সেটআপ সম্পন্ন! আর্কেনে স্বাগতম।",
            income_added: "আয় সেভ করা হয়েছে।",
            expense_added: "ব্যয় সেভ করা হয়েছে।",
            budget_saved: "বাজেট সীমা আপডেট করা হয়েছে।",
            entry_deleted: "এন্ট্রি সফলভাবে মুছে ফেলা হয়েছে।",
            status_safe: "নিরাপদ",
            status_danger: "সীমা অতিক্রম",
            status_near_limit: "সীমার কাছাকাছি",
            status_approaching: "বাড়ছে",
            status_no_limit: "সীমা নেই",
            spent: "ব্যয়",
            rem: "অবশিষ্ট",
            insight_savings_high: "অসাধারণ! আপনি এই মাসে আপনার আয়ের {rate}% সঞ্চয় করেছেন।",
            insight_savings_ok: "আপনি আপনার আয়ের {rate}% সঞ্চয় করেছেন। চালিয়ে যান!",
            insight_overspend: "আপনার ব্যয় এই মাসে আপনার আয়কে ছাড়িয়ে গেছে।",
            insight_top_category: "{category} আপনার সর্বোচ্চ ব্যয়, যা মোট ব্যয়ের {rate}%।",
            insight_over_budgets: "আপনি {count}টি ক্যাটাগরিতে বাজেটের অতিরিক্ত ব্যয় করেছেন।",
            toast_budget_updated: "বাজেট আপডেট করা হয়েছে",
            toast_budget_set: "বাজেট নিশ্চিতভাবে সেট করা হয়েছে",
            toast_income_updated: "আয় আপডেট করা হয়েছে",
            toast_income_saved: "আয় সেভ করা হয়েছে",
            toast_expense_updated: "ব্যয় আপডেট করা হয়েছে",
            toast_expense_saved: "ব্যয় সেভ করা হয়েছে",
            error_valid_amount: "অনুগ্রহ করে একটি সঠিক পরিমাণ লিখুন (> ০)",
            error_budget_exists: "এই মাসে {category} এর জন্য একটি বাজেট ইতিমধ্যে বিদ্যমান।",
            error_enter_amount: "অনুগ্রহ করে একটি পরিমাণ লিখুন",
            error_date_mismatch: "তারিখ অবশ্যই বর্তমান মাসের সাথে মিলতে হবে",
            confirm_delete: "আপনি কি নিশ্চিতভাবে এই এন্ট্রিটি মুছতে চান?",
            edit_income: "আয় এডিট করুন",
            edit_expense: "ব্যয় এডিট করুন",
            edit_budget: "বাজেট এডিট করুন",
            update_entry: "আপডেট করুন",
            budget_title_disabled: "বাজেট সেট করতে প্রথমে আয় যোগ করুন"
        }
    };

    const updateTranslations = (lang) => {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            if (translations[lang][key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.value = translations[lang][key];
                } else {
                    el.innerHTML = translations[lang][key];
                }
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.dataset.i18n_placeholder || el.dataset.i18nPlaceholder;
            if (translations[lang][key]) {
                el.placeholder = translations[lang][key];
            }
        });

        // Update active class on buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });

        // HTML lang attribute
        document.documentElement.lang = lang;

        // Update line-height for Bangla
        if (lang === 'bn') {
            document.body.classList.add('lang-bn');
        } else {
            document.body.classList.remove('lang-bn');
        }
    };

    // DOM Elements - Pages
    const pages = {
        'page-1': document.getElementById('page-1'),
        'page-home-loggedin': document.getElementById('page-home-loggedin'),
        'page-2': document.getElementById('page-2'),
        'page-3': document.getElementById('page-3'),
        'page-4': document.getElementById('page-4'),
        'income-system-surface': document.getElementById('income-system-surface')
    };

    const tabContainers = {
        income: document.getElementById('income-section'),
        expense: document.getElementById('expense-section'),
        budget: document.getElementById('budget-section'),
        analytics: document.getElementById('analytics-section')
    };

    // --- State & Routing ---
    const initApp = () => {
        // Apply language
        updateTranslations(AppProfile.activeLanguage);

        // Hide all pages
        Object.values(pages).forEach(page => {
            if (page) page.classList.add('hidden');
        });

        // Check for active session (BAG-11)
        // AuthDB is defined later but we use the raw localStorage call here
        const session = JSON.parse(localStorage.getItem('arcane_active_session') || 'null');

        if (session && session.userId) {
            console.log('Active session found:', session.username);
            // Restore data from user namespace
            const userData = JSON.parse(localStorage.getItem(`arcane_data_${session.userId}`) || '{"income":[],"expense":[],"budgets":{}}');
            window.Arcane.Data.income = userData.income || [];
            window.Arcane.Data.expense = userData.expense || [];
            window.Arcane.Data.budgets = userData.budgets || {};
            // Sync to legacy keys that finance modules read
            localStorage.setItem('Arcane_Income', JSON.stringify(window.Arcane.Data.income));
            localStorage.setItem('Arcane_Expense', JSON.stringify(window.Arcane.Data.expense));
            localStorage.setItem('Arcane_Budgets', JSON.stringify(window.Arcane.Data.budgets));

            AppProfile.userName = session.username;
            AppProfile.loginType = session.loginType;
            AppProfile.hasOnboarded = true;
            window._currentUserId = session.userId;

            showPage('income-system-surface');
            initializeSystemDashboard();
        } else {
            console.log('No session — showing auth page');
            showPage('page-1');
        }
    };

    const showPage = (pageId) => {
        Object.values(pages).forEach(page => {
            if (page) page.classList.add('hidden');
        });

        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.remove('hidden');
            // Trigger reflow if needed for any potential CSS states, though we removed animations
            void targetPage.offsetWidth;
        }
    };

    // --- Global Event Delegation ---
    document.addEventListener('click', (e) => {

        // 1. Initial "Start Tracking" Button
        // BAG-8: New Login Triggers moved to specific listeners below

        // 2. Next Buttons
        if (e.target.classList.contains('next-step')) {
            const nextTargetId = e.target.getAttribute('data-next');
            if (nextTargetId) {
                showPage(nextTargetId);
            }
        }

        // 3. Option Selection (Context/Usage Type)
        if (e.target.closest('.option-card')) {
            const card = e.target.closest('.option-card');
            document.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');

            AppProfile.usageType = card.dataset.context;
            localStorage.setItem('arcane_context', AppProfile.usageType);
            saveProfile();
        }

        // 4. Currency Selection
        if (e.target.closest('.currency-card')) {
            const card = e.target.closest('.currency-card');
            document.querySelectorAll('.currency-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');

            AppProfile.currency = card.dataset.currency;
            localStorage.setItem('arcane_currency', AppProfile.currency);
            saveProfile();
        }

        // 5. Finish Workflow Button
        if (e.target.classList.contains('finish-workflow')) {
            AppProfile.hasOnboarded = true;
            localStorage.setItem('arcane_onboarded', 'true');
            saveProfile();

            const nextTargetId = e.target.getAttribute('data-next');
            showPage(nextTargetId);
            initializeSystemDashboard();
            showToast(translations[AppProfile.activeLanguage].setup_complete);
        }

        // --- Tab Switching Logic ---
        const navTab = e.target.closest('.nav-tab');
        if (navTab) {
            console.log("Tab clicked:", navTab.dataset.tab);
            const tabName = navTab.dataset.tab;
            document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
            navTab.classList.add('active');

            Object.values(tabContainers).forEach(container => {
                if (container) container.classList.add('hidden');
            });

            const activeContainer = tabContainers[tabName];
            if (activeContainer) {
                activeContainer.classList.remove('hidden');
            }

            if (tabName === 'income') {
                renderIncomeSystem();
            } else if (tabName === 'expense') {
                renderExpenseSystem();
                checkExpenseDependency();
            } else if (tabName === 'budget') {
                renderBudgetSystem();
            } else if (tabName === 'analytics') {
                renderAnalyticsSystem();
            }
        }

        if (e.target.id === 'go-to-income') {
            document.querySelector('[data-tab="income"]').click();
        }

        // --- Expense Form Handlers ---
        if (e.target.id === 'open-add-expense') {
            document.getElementById('add-expense-overlay').classList.remove('hidden');
            // Auto-set date to today matching active month if possible
            const dateInput = document.getElementById('expense-date');
            if (dateInput) {
                const today = new Date();
                const d = String(today.getDate()).padStart(2, '0');
                const m = String(AppProfile.activeMonth + 1).padStart(2, '0');
                const y = AppProfile.activeYear;
                dateInput.value = `${y}-${m}-${d}`;
            }
        }

        if (e.target.id === 'close-expense-form' || e.target.id === 'cancel-expense-form') {
            document.getElementById('add-expense-overlay').classList.add('hidden');
            document.getElementById('expense-form').reset();
            document.getElementById('expense-form-error').classList.add('hidden');
            editingExpenseId = null;
        }

        // --- Budget Form Handlers ---
        if (e.target.id === 'open-set-budget') {
            document.getElementById('set-budget-overlay').classList.remove('hidden');
            document.getElementById('budget-form').reset();
            document.getElementById('budget-form-error').classList.add('hidden');
            document.querySelector('#set-budget-overlay h2').textContent = "Set Budget";
            document.querySelector('#budget-form .submit-btn').textContent = "Save Budget";
        }

        if (e.target.id === 'close-budget-form' || e.target.id === 'cancel-budget-form') {
            document.getElementById('set-budget-overlay').classList.add('hidden');
            document.getElementById('budget-form').reset();
            document.getElementById('budget-form-error').classList.add('hidden');
        }

        if (e.target.id === 'go-to-income-ana') {
            document.querySelector('[data-tab="income"]').click();
        }

        // Month Navigation
        if (e.target.closest('#prev-month')) {
            AppProfile.activeMonth--;
            if (AppProfile.activeMonth < 0) {
                AppProfile.activeMonth = 11;
                AppProfile.activeYear--;
            }
            saveProfile();
            initializeSystemDashboard();
            renderAnalyticsSystem();
        }

        if (e.target.closest('#next-month')) {
            AppProfile.activeMonth++;
            if (AppProfile.activeMonth > 11) {
                AppProfile.activeMonth = 0;
                AppProfile.activeYear++;
            }
            saveProfile();
            initializeSystemDashboard();
            renderAnalyticsSystem();
        }

        // --- Language Switcher ---
        if (e.target.classList.contains('lang-btn')) {
            const lang = e.target.dataset.lang;
            AppProfile.activeLanguage = lang;
            localStorage.setItem('arcane_language', lang);
            saveProfile();
            updateTranslations(lang);
            // Refresh systems to update month labels, etc.
            initializeSystemDashboard();
            if (!tabContainers.analytics.classList.contains('hidden')) {
                renderAnalyticsSystem();
            }
        }
    });

    // --- BAG-2 & BAG-3: System Dashboard ---
    let editingIncomeId = null;
    let editingExpenseId = null;
    let expenseBreakdownChart = null;
    let expenseTrendChart = null;

    const initializeSystemDashboard = () => {
        console.log("System Dashboard Initializing.");
        updateProfileUI();
        renderIncomeSystem();
        renderExpenseSystem();
        renderBudgetSystem(); // Initialize budget system

        // BAG-8: UI State based on login
        if (AppProfile.hasOnboarded) {
            const userStatus = document.getElementById('header-user-status');
            const menuToggle = document.getElementById('menu-toggle-btn');
            if (userStatus) userStatus.classList.remove('hidden');
            if (menuToggle) menuToggle.classList.remove('hidden');

            const displayName = document.getElementById('user-display-name');
            if (displayName) displayName.textContent = AppProfile.userName || 'User';

            // Side Menu Sync
            const menuName = document.getElementById('menu-user-name');
            const menuType = document.getElementById('menu-user-type');
            const menuAvatar = document.getElementById('menu-avatar');

            if (menuName) menuName.textContent = AppProfile.userName || 'User';
            if (menuType) menuType.textContent = AppProfile.loginType === 'account' ? 'Premium Account' : 'Guest Session';
            if (menuAvatar) menuAvatar.textContent = (AppProfile.userName || 'U')[0].toUpperCase();
        }
    };

    const updateProfileUI = () => {
        const periodLabel = document.getElementById('active-period-label');
        const currencyTags = document.querySelectorAll('.currency-tag, .currency-label');

        if (periodLabel) {
            const monthsEn = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
            const monthsBn = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
            const months = AppProfile.activeLanguage === 'bn' ? monthsBn : monthsEn;
            periodLabel.textContent = `${months[AppProfile.activeMonth]} ${AppProfile.activeYear}`;
        }

        currencyTags.forEach(tag => tag.textContent = AppProfile.currency);
    };

    const renderIncomeSystem = () => {
        const listContainer = document.getElementById('income-list');
        const totalAmountEl = document.getElementById('total-income-amount');

        // Rule 7: Filter ONLY for activeMonth & activeYear
        const monthlyData = window.Arcane.Data.income.filter(item => {
            // Note: entry.month is 1-indexed, AppProfile.activeMonth is 0-indexed
            return (item.month - 1) === AppProfile.activeMonth && item.year === AppProfile.activeYear;
        });

        // Calculate precision totals
        const total = monthlyData.reduce((sum, item) => sum + parseFloat(item.amount), 0);
        totalAmountEl.innerHTML = `${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span class="currency-tag">${AppProfile.currency}</span>`;

        if (monthlyData.length === 0) {
            listContainer.innerHTML = `
                <div class="empty-list-msg">
                    <p data-i18n="no_income_msg">${translations[AppProfile.activeLanguage].no_income_msg}</p>
                </div>
            `;
            checkExpenseDependency();
            return;
        }

        // Render UI with Edit/Delete Actions
        listContainer.innerHTML = monthlyData.map(item => `
            <div class="income-item fade-in" data-id="${item.id}">
                <div class="item-info">
                    <span class="item-source">${item.source}</span>
                    <span class="item-meta">${item.date} ${item.note ? '• ' + item.note : ''}</span>
                </div>
                <div class="item-right-group">
                    <div class="item-amount">+ ${parseFloat(item.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                    <div class="item-actions">
                        <button class="action-btn edit-btn" data-id="${item.id}" aria-label="Edit Entry">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                        </button>
                        <button class="action-btn delete-btn" data-id="${item.id}" aria-label="Delete Entry">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        checkExpenseDependency();
    };

    const checkExpenseDependency = () => {
        const softBlock = document.getElementById('expense-soft-block');
        const expenseContent = document.getElementById('expense-content');

        // Filter income for active month
        const monthlyIncome = window.Arcane.Data.income.filter(item =>
            (item.month - 1) === AppProfile.activeMonth && item.year === AppProfile.activeYear
        );

        if (monthlyIncome.length === 0) {
            softBlock.classList.remove('hidden');
            expenseContent.classList.add('hidden');
        } else {
            softBlock.classList.add('hidden');
            expenseContent.classList.remove('hidden');
        }
    };

    const renderExpenseSystem = () => {
        const listContainer = document.getElementById('expense-list');
        const totalAmountEl = document.getElementById('total-expense-amount');
        const remainingEl = document.getElementById('remaining-balance');
        const expTotalIncomeEl = document.getElementById('exp-total-income');
        const balanceWarning = document.getElementById('balance-warning');

        // Filter for active month
        const monthlyIncomeData = window.Arcane.Data.income.filter(item =>
            (item.month - 1) === AppProfile.activeMonth && item.year === AppProfile.activeYear
        );
        const totalIncome = monthlyIncomeData.reduce((sum, item) => sum + parseFloat(item.amount), 0);

        const monthlyExpenseData = window.Arcane.Data.expense.filter(item =>
            (item.month - 1) === AppProfile.activeMonth && item.year === AppProfile.activeYear
        );

        const totalExpense = monthlyExpenseData.reduce((sum, item) => sum + parseFloat(item.amount), 0);
        const remaining = totalIncome - totalExpense;

        totalAmountEl.textContent = `${totalExpense.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        remainingEl.textContent = `${remaining.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

        if (expTotalIncomeEl) {
            expTotalIncomeEl.textContent = `${totalIncome.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        }

        // Balance Protection Logic
        if (balanceWarning) {
            if (remaining < 0) {
                balanceWarning.classList.remove('hidden');
            } else {
                balanceWarning.classList.add('hidden');
            }
        }

        if (monthlyExpenseData.length === 0) {
            listContainer.innerHTML = `
                <div class="empty-list-msg">
                    <p data-i18n="no_expenses_msg">${translations[AppProfile.activeLanguage].no_expenses_msg}</p>
                </div>
            `;
            return;
        }

        const currentTranslations = translations[AppProfile.activeLanguage];
        const categoryMap = {
            "Food": "food",
            "Transport": "transport",
            "Bills": "bills",
            "Shopping": "shopping",
            "Others": "others"
        };

        listContainer.innerHTML = monthlyExpenseData.map(item => {
            const catKey = categoryMap[item.category] || item.category.toLowerCase();
            const translatedCat = currentTranslations[catKey] || item.category;

            return `
                <div class="income-item fade-in" data-id="${item.id}" style="border-left: 4px solid #FFB5B5;">
                    <div class="item-info">
                        <span class="item-source">${translatedCat}</span>
                        <span class="item-meta">${item.date} ${item.note ? '• ' + item.note : ''}</span>
                    </div>
                    <div class="item-right-group">
                        <div class="item-amount" style="color: #EF4444;">- ${parseFloat(item.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                        <div class="item-actions">
                            <button class="action-btn edit-expense-btn" data-id="${item.id}" aria-label="Edit Expense">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                            </button>
                            <button class="action-btn delete-expense-btn" data-id="${item.id}" aria-label="Delete Expense">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    };

    const renderBudgetSystem = () => {
        const listContainer = document.getElementById('budget-category-list');
        const incomeEl = document.getElementById('budget-total-income');
        const allocatedEl = document.getElementById('budget-total-allocated');
        const remainingEl = document.getElementById('budget-income-remaining');
        const warningEl = document.getElementById('allocated-warning');

        if (!listContainer) return;

        const currentMonthYear = `${String(AppProfile.activeMonth + 1).padStart(2, '0')}-${AppProfile.activeYear}`;
        const lang = AppProfile.activeLanguage;
        const currentTranslations = translations[lang];

        // Calculate data
        const monthlyExpenseData = window.Arcane.Data.expense.filter(item =>
            (item.month - 1) === AppProfile.activeMonth && item.year === AppProfile.activeYear
        );

        const monthlyIncomeData = window.Arcane.Data.income.filter(item =>
            (item.month - 1) === AppProfile.activeMonth && item.year === AppProfile.activeYear
        );
        const totalIncome = monthlyIncomeData.reduce((sum, item) => sum + parseFloat(item.amount), 0);

        const categories = [
            { name: "Food", key: "food", icon: "🍔" },
            { name: "Transport", key: "transport", icon: "🚗" },
            { name: "Bills", key: "bills", icon: "💡" },
            { name: "Shopping", key: "shopping", icon: "🛍" },
            { name: "Others", key: "others", icon: "✨" }
        ];

        let totalAllocated = 0;

        listContainer.innerHTML = categories.map(cat => {
            const budgetKey = `${currentMonthYear}-${cat.name}`;
            const budgetData = window.Arcane.Data.budgets[budgetKey];
            const limit = budgetData ? parseFloat(budgetData.amount) : 0;
            totalAllocated += limit;

            const spent = monthlyExpenseData
                .filter(exp => exp.category === cat.name)
                .reduce((sum, exp) => sum + parseFloat(exp.amount), 0);

            const progress = limit > 0 ? (spent / limit) * 100 : 0;
            const remaining = limit - spent;

            let statusClass = "status-safe";
            let barClass = "bar-safe";
            let statusText = currentTranslations.status_safe;

            if (limit > 0) {
                if (progress >= 100) {
                    statusClass = "status-danger";
                    barClass = "bar-danger";
                    statusText = currentTranslations.status_danger;
                } else if (progress >= 90) {
                    statusClass = "status-strong-warning";
                    barClass = "bar-strong-warning";
                    statusText = currentTranslations.status_near_limit;
                } else if (progress >= 70) {
                    statusClass = "status-warning";
                    barClass = "bar-warning";
                    statusText = currentTranslations.status_approaching;
                }
            } else {
                statusText = currentTranslations.status_no_limit;
            }

            const catNameTranslated = currentTranslations[cat.key];

            return `
                <div class="budget-card fade-in edit-budget-btn" data-category="${cat.name}">
                    <span class="budget-status-tag ${statusClass}">${statusText}</span>
                    <div class="budget-card-header">
                        <div class="budget-category-info">
                            <span style="font-size: 1.25rem;">${cat.icon}</span>
                            <span class="budget-category-name">${catNameTranslated}</span>
                        </div>
                        <span class="budget-limit-btn">${limit > 0 ? limit.toLocaleString(undefined, { minimumFractionDigits: 2 }) : currentTranslations.set_budget}</span>
                    </div>
                    <div class="budget-progress-container">
                        <div class="budget-progress-bar ${barClass}" style="width: ${Math.min(100, progress)}%"></div>
                    </div>
                    <div class="budget-math">
                        <span>${currentTranslations.spent} <span class="budget-spent-heavy">${spent.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span></span>
                        <span>${limit > 0 ? currentTranslations.rem + ' ' + remaining.toLocaleString(undefined, { minimumFractionDigits: 2 }) : AppProfile.currency}</span>
                    </div>
                </div>
            `;
        }).join('');

        const emptyStateEl = document.getElementById('budget-empty-state');

        const hasBudgets = categories.some(cat => window.Arcane.Data.budgets[`${currentMonthYear}-${cat.name}`]);

        if (!hasBudgets) {
            listContainer.classList.add('hidden');
            emptyStateEl.classList.remove('hidden');
        } else {
            listContainer.classList.remove('hidden');
            emptyStateEl.classList.add('hidden');
        }

        // Zone 1 Update
        incomeEl.textContent = totalIncome.toLocaleString(undefined, { minimumFractionDigits: 2 });
        allocatedEl.textContent = totalAllocated.toLocaleString(undefined, { minimumFractionDigits: 2 });
        const budgetRemaining = totalIncome - totalAllocated;
        remainingEl.textContent = budgetRemaining.toLocaleString(undefined, { minimumFractionDigits: 2 });

        if (totalAllocated > totalIncome) {
            warningEl.classList.remove('hidden');
        } else {
            warningEl.classList.add('hidden');
        }

        // Zone 2 Logic: Dependency check
        const setBudgetBtn = document.getElementById('open-set-budget');
        if (setBudgetBtn) {
            if (totalIncome <= 0) {
                setBudgetBtn.disabled = true;
                setBudgetBtn.style.opacity = "0.5";
                setBudgetBtn.style.cursor = "not-allowed";
                setBudgetBtn.title = currentTranslations.budget_title_disabled;
            } else {
                setBudgetBtn.disabled = false;
                setBudgetBtn.style.opacity = "1";
                setBudgetBtn.style.cursor = "pointer";
                setBudgetBtn.title = "";
            }
        }
    };

    const renderAnalyticsSystem = () => {
        const incomeEl = document.getElementById('ana-total-income');
        const expenseEl = document.getElementById('ana-total-expense');
        const savingsEl = document.getElementById('ana-savings');
        const rateEl = document.getElementById('ana-savings-rate');
        const emptyStateEl = document.getElementById('ana-empty-state');
        const chartCanvas = document.getElementById('expense-breakdown-chart');
        const summaryHeader = document.getElementById('ana-summary-header');
        const incomeGuidance = document.getElementById('ana-income-guidance');
        const analyticsGrid = document.querySelector('.analytics-grid');
        const budgetPerfHeader = document.querySelectorAll('.analytics-section .section-header')[1]; // Performance
        const insightsHeader = document.querySelectorAll('.analytics-section .section-header')[2]; // Insights
        const budgetPerfList = document.getElementById('ana-performance-list');
        const insightsContainer = document.getElementById('ana-insights-container');

        // Calculate Monthly Data
        const monthlyExpenseData = window.Arcane.Data.expense.filter(item =>
            (item.month - 1) === AppProfile.activeMonth && item.year === AppProfile.activeYear
        );

        const monthlyIncomeData = window.Arcane.Data.income.filter(item =>
            (item.month - 1) === AppProfile.activeMonth && item.year === AppProfile.activeYear
        );

        const totalIncome = monthlyIncomeData.reduce((sum, item) => sum + parseFloat(item.amount), 0);
        const totalExpense = monthlyExpenseData.reduce((sum, exp) => sum + parseFloat(exp.amount), 0);
        const savings = totalIncome - totalExpense;
        const savingsRate = totalIncome > 0 ? (savings / totalIncome) * 100 : 0;

        // --- EDGE CASE: NO INCOME ---
        if (totalIncome === 0) {
            incomeGuidance.classList.remove('hidden');
            summaryHeader.classList.add('hidden');
            if (analyticsGrid) analyticsGrid.classList.add('hidden');
            if (budgetPerfHeader) budgetPerfHeader.classList.add('hidden');
            if (insightsHeader) insightsHeader.classList.add('hidden');
            budgetPerfList.classList.add('hidden');
            insightsContainer.classList.add('hidden');
            return;
        }

        incomeGuidance.classList.add('hidden');
        summaryHeader.classList.remove('hidden');
        if (analyticsGrid) analyticsGrid.classList.remove('hidden');
        if (budgetPerfHeader) budgetPerfHeader.classList.remove('hidden');
        if (insightsHeader) insightsHeader.classList.remove('hidden');
        budgetPerfList.classList.remove('hidden');
        insightsContainer.classList.remove('hidden');

        const currentTranslations = translations[AppProfile.activeLanguage];

        // Update Zone 1 Summary
        incomeEl.textContent = totalIncome.toLocaleString(undefined, { minimumFractionDigits: 2 });
        expenseEl.textContent = totalExpense.toLocaleString(undefined, { minimumFractionDigits: 2 });
        savingsEl.textContent = savings.toLocaleString(undefined, { minimumFractionDigits: 2 });
        savingsEl.style.color = savings >= 0 ? '#10B981' : '#DC2626';
        rateEl.textContent = (totalIncome > 0 ? savingsRate.toFixed(1) : "0") + "%";
        rateEl.style.color = savingsRate > 0 ? '#9CCFFF' : (savingsRate < 0 ? '#DC2626' : 'inherit');

        // Zone 2: Expense Breakdown Chart
        if (monthlyExpenseData.length === 0) {
            if (expenseBreakdownChart) {
                expenseBreakdownChart.destroy();
                expenseBreakdownChart = null;
            }
            chartCanvas.classList.add('hidden');
            emptyStateEl.classList.remove('hidden');
        } else {
            chartCanvas.classList.remove('hidden');
            emptyStateEl.classList.add('hidden');

            const categories = [
                { name: "Food", key: "food" },
                { name: "Transport", key: "transport" },
                { name: "Bills", key: "bills" },
                { name: "Shopping", key: "shopping" },
                { name: "Others", key: "others" }
            ];
            const categoryData = categories.map(cat => {
                return monthlyExpenseData
                    .filter(exp => exp.category === cat.name)
                    .reduce((sum, exp) => sum + parseFloat(exp.amount), 0);
            });
            const categoryLabels = categories.map(cat => currentTranslations[cat.key]);

            const ctx = chartCanvas.getContext('2d');
            if (expenseBreakdownChart) {
                expenseBreakdownChart.data.labels = categoryLabels;
                expenseBreakdownChart.data.datasets[0].data = categoryData;
                expenseBreakdownChart.update();
            } else {
                expenseBreakdownChart = new Chart(ctx, {
                    type: 'doughnut',
                    data: {
                        labels: categoryLabels,
                        datasets: [{
                            data: categoryData,
                            backgroundColor: ['#9CCFFF', '#8BE4FF', '#A5D8FF', '#B2E2FF', '#D1EEFF'],
                            borderWidth: 0,
                            hoverOffset: 10
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                position: 'bottom',
                                labels: {
                                    usePointStyle: true,
                                    padding: 20,
                                    font: { family: "'Outfit', sans-serif", size: 12 }
                                }
                            }
                        },
                        cutout: '70%',
                        animation: { duration: 800 } // Subtle animation
                    }
                });
            }
        }

        // --- Zone 3: Monthly Trend Analysis ---
        const trendCanvas = document.getElementById('expense-trend-chart');
        const trendEmptyState = document.getElementById('trend-empty-state');

        const daysInMonth = new Date(AppProfile.activeYear, AppProfile.activeMonth + 1, 0).getDate();
        const dailyData = new Array(daysInMonth).fill(0);

        monthlyExpenseData.forEach(exp => {
            const day = new Date(exp.date).getDate();
            if (day <= dailyData.length) {
                dailyData[day - 1] += parseFloat(exp.amount);
            }
        });

        if (monthlyExpenseData.length === 0) {
            if (expenseTrendChart) {
                expenseTrendChart.destroy();
                expenseTrendChart = null;
            }
            trendCanvas.classList.add('hidden');
            trendEmptyState.classList.remove('hidden');
        } else {
            trendCanvas.classList.remove('hidden');
            trendEmptyState.classList.add('hidden');

            const labels = Array.from({ length: daysInMonth }, (_, i) => i + 1);
            const trendCtx = trendCanvas.getContext('2d');
            const datasetLabel = currentTranslations.spending_trend;

            if (expenseTrendChart) {
                expenseTrendChart.data.datasets[0].label = datasetLabel;
                expenseTrendChart.data.datasets[0].data = dailyData;
                expenseTrendChart.update();
            } else {
                expenseTrendChart = new Chart(trendCtx, {
                    type: 'line',
                    data: {
                        labels: labels,
                        datasets: [{
                            label: datasetLabel,
                            data: dailyData,
                            borderColor: '#9CCFFF',
                            backgroundColor: 'rgba(156, 207, 255, 0.1)',
                            fill: true,
                            tension: 0.4,
                            pointRadius: 3,
                            pointBackgroundColor: '#9CCFFF'
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { display: false } },
                        scales: {
                            y: { beginAtZero: true, grid: { display: false } },
                            x: { grid: { display: false } }
                        }
                    }
                });
            }
        }

        // --- Zone 4: Budget Performance Summary ---
        const perfList = document.getElementById('ana-performance-list');
        perfList.innerHTML = '';
        const currentMonthYear = `${String(AppProfile.activeMonth + 1).padStart(2, '0')}-${AppProfile.activeYear}`;

        const budgetEntries = Object.entries(window.Arcane.Data.budgets).filter(([key]) => key.startsWith(currentMonthYear));

        if (budgetEntries.length === 0) {
            perfList.innerHTML = `<p style="color: #666; grid-column: 1/-1; text-align: center;">${currentTranslations.no_budgets_title}.</p>`;
        } else {
            const categoriesMap = {
                "Food": "food",
                "Transport": "transport",
                "Bills": "bills",
                "Shopping": "shopping",
                "Others": "others"
            };
            budgetEntries.forEach(([key, budgetData]) => {
                const category = key.split('-')[2];
                const limit = typeof budgetData === 'object' ? budgetData.limit : budgetData;
                const spent = monthlyExpenseData
                    .filter(exp => exp.category === category)
                    .reduce((sum, exp) => sum + parseFloat(exp.amount), 0);

                const percent = (spent / limit) * 100;
                let status = currentTranslations.status_safe;
                let statusClass = "status-calm";
                if (percent >= 100) { status = currentTranslations.status_danger; statusClass = "status-danger"; }
                else if (percent >= 90) { status = currentTranslations.status_near_limit; statusClass = "status-warning"; }

                const card = document.createElement('div');
                card.className = 'budget-card';
                card.innerHTML = `
                    <div class="budget-card-header">
                        <h4>${currentTranslations[categoriesMap[category]] || category}</h4>
                        <span class="status-tag ${statusClass}">${status}</span>
                    </div>
                    <div class="budget-card-stats">
                        <div class="stat-group">
                            <span>${currentTranslations.spent}</span>
                            <p>${spent.toLocaleString()}</p>
                        </div>
                        <div class="stat-group">
                            <span>${translations[AppProfile.activeLanguage].monthly_limit}</span>
                            <p>${limit.toLocaleString()}</p>
                        </div>
                    </div>
                `;
                perfList.appendChild(card);
            });
        }

        // --- Zone 5: Smart Insights ---
        const insightsList = document.getElementById('ana-insights-list');
        insightsList.innerHTML = '';
        const insights = [];

        // Insight 1: Savings Rate
        if (savingsRate > 50) {
            insights.push({ icon: '🎉', text: currentTranslations.insight_savings_high.replace('{rate}', savingsRate.toFixed(1)) });
        } else if (savingsRate > 0) {
            insights.push({ icon: '📈', text: currentTranslations.insight_savings_ok.replace('{rate}', savingsRate.toFixed(1)) });
        } else if (totalIncome > 0) {
            insights.push({ icon: '⚠️', text: currentTranslations.insight_overspend });
        }

        // Insight 2: Top Category
        const categories = ["Food", "Transport", "Bills", "Shopping", "Others"];
        const categoriesMap = {
            "Food": "food",
            "Transport": "transport",
            "Bills": "bills",
            "Shopping": "shopping",
            "Others": "others"
        };
        if (totalExpense > 0) {
            const catTotals = categories.map(cat => ({
                name: cat,
                total: monthlyExpenseData.filter(e => e.category === cat).reduce((s, e) => s + parseFloat(e.amount), 0)
            })).sort((a, b) => b.total - a.total);

            if (catTotals[0].total > 0) {
                const perc = (catTotals[0].total / totalExpense) * 100;
                const catName = currentTranslations[categoriesMap[catTotals[0].name]] || catTotals[0].name;
                insights.push({ icon: '🔍', text: currentTranslations.insight_top_category.replace('{category}', catName).replace('{rate}', perc.toFixed(0)) });
            }
        }

        // Insight 3: Budget Overages
        const overBudgets = budgetEntries.filter(([key, data]) => {
            const cat = key.split('-')[2];
            const lim = typeof data === 'object' ? data.limit : data;
            const spent = monthlyExpenseData.filter(e => e.category === cat).reduce((s, e) => s + parseFloat(e.amount), 0);
            return spent > lim;
        });

        if (overBudgets.length > 0) {
            insights.push({ icon: '🚩', text: currentTranslations.insight_over_budgets.replace('{count}', overBudgets.length) });
        }

        // --- EDGE CASE: NO BUDGETS ---
        if (budgetEntries.length === 0) {
            if (budgetPerfHeader) budgetPerfHeader.classList.add('hidden');
            budgetPerfList.classList.add('hidden');
        } else {
            if (budgetPerfHeader) budgetPerfHeader.classList.remove('hidden');
            budgetPerfList.classList.remove('hidden');
        }

        if (insights.length === 0) {
            insightsList.innerHTML = '<li class="insight-item" style="justify-content: center;">Add expenses or budgets to see personalized insights.</li>';
        } else {
            insights.forEach(ins => {
                const li = document.createElement('li');
                li.className = 'insight-item';
                li.innerHTML = `<span class="insight-icon">${ins.icon}</span> <span>${ins.text}</span>`;
                insightsList.appendChild(li);
            });
        }
    };

    // --- Budget Form Logic ---
    const setBudgetOverlay = document.getElementById('set-budget-overlay');
    const budgetForm = document.getElementById('budget-form');

    // The CRUD logic is already in the global click listener, but form submission needs to be handled here.
    if (budgetForm) {
        budgetForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const category = document.getElementById('budget-category').value;
            const amount = parseFloat(document.getElementById('budget-amount').value);
            const note = document.getElementById('budget-note').value;
            const errorContainer = document.getElementById('budget-form-error');

            const t = translations[AppProfile.activeLanguage];

            if (isNaN(amount) || amount <= 0) {
                if (errorContainer) {
                    errorContainer.textContent = t.error_valid_amount;
                    errorContainer.classList.remove('hidden');
                }
                return;
            }

            const currentMonthYear = `${String(AppProfile.activeMonth + 1).padStart(2, '0')}-${AppProfile.activeYear}`;
            const budgetKey = `${currentMonthYear}-${category}`;

            // Duplicate Check: Only error if creating NEW (editing mode heading is "Edit Budget")
            const isEditing = document.querySelector('#set-budget-overlay h2').textContent === (AppProfile.activeLanguage === 'bn' ? "বাজেট এডিট করুন" : "Edit Budget");
            if (!isEditing && window.Arcane.Data.budgets[budgetKey]) {
                if (errorContainer) {
                    const catName = t[category.toLowerCase()] || category;
                    errorContainer.textContent = t.error_budget_exists.replace('{category}', catName);
                    errorContainer.classList.remove('hidden');
                }
                return;
            }

            // Disable button
            const btn = budgetForm.querySelector('.submit-btn');
            if (btn) btn.disabled = true;

            window.Arcane.Data.budgets[budgetKey] = {
                category: category,
                amount: amount, // Keeping amount for compatibility with renderBudgetSystem, but adding limit
                limit: amount,
                month: AppProfile.activeMonth + 1,
                year: AppProfile.activeYear,
                note: note
            };
            localStorage.setItem('Arcane_Budgets', JSON.stringify(window.Arcane.Data.budgets));

            // Instant Feedback
            showToast(isEditing ? t.toast_budget_updated : t.toast_budget_set);
            renderBudgetSystem();
            renderAnalyticsSystem();

            setTimeout(() => {
                if (btn) btn.disabled = false;
                if (setBudgetOverlay) setBudgetOverlay.classList.add('hidden');
                budgetForm.reset();
            }, 600);
        });
    }

    // Income Form Logic
    const addIncomeOverlay = document.getElementById('add-income-overlay');
    const incomeForm = document.getElementById('income-form');
    const formHeader = document.querySelector('#add-income-overlay h2');
    const submitBtn = document.querySelector('#income-form .submit-btn');

    document.addEventListener('click', (e) => {
        const t = translations[AppProfile.activeLanguage];
        // ... (previous global delegation logic remains higher up) ...

        // Open Add Income Modal (Create Mode)
        if (e.target.closest('#open-add-income')) {
            editingIncomeId = null; // Reset to Create mode
            formHeader.textContent = t.add_income;
            submitBtn.textContent = t.save_entry;
            incomeForm.reset();
            document.getElementById('income-date').valueAsDate = new Date(); // default to today
            addIncomeOverlay.classList.remove('hidden');
        }

        // Close form (click outside, X, or Cancel button)
        if (e.target.id === 'close-income-form' || e.target.id === 'cancel-income-form' || e.target === addIncomeOverlay) {
            addIncomeOverlay.classList.add('hidden');
            editingIncomeId = null; // Clear state
        }

        // Expense CRUD Logic
        const deleteExpenseBtn = e.target.closest('.delete-expense-btn');
        if (deleteExpenseBtn) {
            if (!confirm(t.confirm_delete)) return;
            const entryId = parseInt(deleteExpenseBtn.getAttribute('data-id'));
            window.Arcane.Data.expense = window.Arcane.Data.expense.filter(item => item.id !== entryId);
            localStorage.setItem('Arcane_Expense', JSON.stringify(window.Arcane.Data.expense));
            renderExpenseSystem();
            renderBudgetSystem(); // Update budgets after expense change
            renderAnalyticsSystem();
            showToast(t.entry_deleted);
        }

        const editExpenseBtn = e.target.closest('.edit-expense-btn');
        if (editExpenseBtn) {
            const entryId = parseInt(editExpenseBtn.getAttribute('data-id'));
            const entryToEdit = window.Arcane.Data.expense.find(item => item.id === entryId);
            if (entryToEdit) {
                editingExpenseId = entryId;
                document.getElementById('expense-amount').value = entryToEdit.amount;
                document.getElementById('expense-category').value = entryToEdit.category;
                document.getElementById('expense-date').value = entryToEdit.date;
                document.getElementById('expense-note').value = entryToEdit.note || '';

                document.querySelector('#add-expense-overlay h2').textContent = t.edit_expense;
                document.querySelector('#expense-form .submit-btn').textContent = t.update_entry;
                document.getElementById('add-expense-overlay').classList.remove('hidden');
            }
        }

        // Budget CRUD Logic
        const deleteBudgetBtn = e.target.closest('.delete-budget-btn');
        if (deleteBudgetBtn) {
            if (!confirm(t.confirm_delete)) return;
            const category = deleteBudgetBtn.getAttribute('data-category');
            const currentMonthYear = `${String(AppProfile.activeMonth + 1).padStart(2, '0')}-${AppProfile.activeYear}`;
            const budgetKey = `${currentMonthYear}-${category}`;
            delete window.Arcane.Data.budgets[budgetKey];
            localStorage.setItem('Arcane_Budgets', JSON.stringify(window.Arcane.Data.budgets));
            renderBudgetSystem();
            showToast(t.entry_deleted);
        }

        const editBudgetBtn = e.target.closest('.edit-budget-btn');
        if (editBudgetBtn) {
            const category = editBudgetBtn.getAttribute('data-category');
            const currentMonthYear = `${String(AppProfile.activeMonth + 1).padStart(2, '0')}-${AppProfile.activeYear}`;
            const budgetKey = `${currentMonthYear}-${category}`;
            const budgetData = window.Arcane.Data.budgets[budgetKey];

            if (budgetData !== undefined) {
                document.getElementById('budget-category').value = category;
                // Handle legacy scalar values if any
                document.getElementById('budget-amount').value = typeof budgetData === 'object' ? budgetData.amount : budgetData;
                document.getElementById('budget-note').value = budgetData.note || '';

                document.querySelector('#set-budget-overlay h2').textContent = t.edit_budget;
                document.querySelector('#budget-form .submit-btn').textContent = t.update_entry;
                document.getElementById('set-budget-overlay').classList.remove('hidden');
            }
        }

        // Copy Budgets logic removed per instruction 9

        // --- PRECISION CRUD CONTROLS ---

        // Delete Logic
        const deleteBtn = e.target.closest('.delete-btn');
        if (deleteBtn) {
            if (!confirm(t.confirm_delete)) return;
            const entryId = parseInt(deleteBtn.getAttribute('data-id'));
            window.Arcane.Data.income = window.Arcane.Data.income.filter(item => item.id !== entryId);
            localStorage.setItem('Arcane_Income', JSON.stringify(window.Arcane.Data.income));
            renderIncomeSystem(); // Precision recount
            renderExpenseSystem(); // Update balance if income changed
            renderBudgetSystem(); // Update budgets if income changed
            renderAnalyticsSystem();
            showToast(t.entry_deleted);
        }

        // Edit Logic
        const editBtn = e.target.closest('.edit-btn');
        if (editBtn) {
            const entryId = parseInt(editBtn.getAttribute('data-id'));
            const entryToEdit = window.Arcane.Data.income.find(item => item.id === entryId);

            if (entryToEdit) {
                editingIncomeId = entryId;

                formHeader.textContent = t.edit_income;
                submitBtn.textContent = t.update_entry;

                // Populate Form
                document.getElementById('income-amount').value = entryToEdit.amount;
                document.getElementById('income-source').value = entryToEdit.source;
                document.getElementById('income-date').value = entryToEdit.date;
                document.getElementById('income-note').value = entryToEdit.note || '';

                // Switch Modal to Update Mode
                const editHeading = AppProfile.activeLanguage === 'bn' ? "আয় এডিট করুন" : "Edit Income";
                const updateLabel = AppProfile.activeLanguage === 'bn' ? "এন্ট্রি আপডেট করুন" : "Update Entry";
                formHeader.textContent = editHeading;
                submitBtn.textContent = updateLabel;

                addIncomeOverlay.classList.remove('hidden');
            }
        }
    });

    // --- Form Submissions ---

    if (incomeForm) {
        const errorContainer = document.getElementById('income-form-error');
        const successContainer = document.getElementById('income-form-success');

        incomeForm.addEventListener('submit', (e) => {
            e.preventDefault();

            if (errorContainer) {
                errorContainer.classList.add('hidden');
                errorContainer.textContent = '';
            }
            if (successContainer) {
                successContainer.textContent = '';
            }

            renderExpenseSystem(); // Update balance if income changed

            // Unified form data collection
            const amountStr = document.getElementById('income-amount').value;
            const amount = parseFloat(amountStr);
            const source = document.getElementById('income-source').value;
            const dateStr = document.getElementById('income-date').value;
            const note = document.getElementById('income-note').value;

            const t = translations[AppProfile.activeLanguage];

            // 1. Validate Amount
            if (isNaN(amount) || amount <= 0) {
                if (errorContainer) {
                    errorContainer.textContent = t.error_enter_amount;
                    errorContainer.classList.remove('hidden');
                }
                return;
            }

            // 2. Validate Date belongs to Active Month
            let inputMonth = AppProfile.activeMonth + 1;
            let inputYear = AppProfile.activeYear;

            if (dateStr) {
                const [year, month, day] = dateStr.split('-').map(Number);
                if ((month - 1) !== AppProfile.activeMonth || year !== AppProfile.activeYear) {
                    if (errorContainer) {
                        errorContainer.textContent = t.error_date_mismatch;
                        errorContainer.classList.remove('hidden');
                    }
                    return;
                }
                inputMonth = month; // Keep 1-indexed for the data object
                inputYear = year;
            }

            // Disable button during process
            const btn = incomeForm.querySelector('.submit-btn');
            if (btn) btn.disabled = true;

            if (editingIncomeId) {
                // UPDATE EXISTING
                const index = window.Arcane.Data.income.findIndex(item => item.id === editingIncomeId);
                if (index !== -1) {
                    window.Arcane.Data.income[index] = {
                        ...window.Arcane.Data.income[index],
                        amount: amountStr,
                        source: source,
                        date: dateStr,
                        note: note,
                        month: inputMonth,
                        year: inputYear
                    };
                }
                editingIncomeId = null; // Reset
            } else {
                // CREATE NEW
                const newEntry = {
                    id: Date.now(),
                    amount: amountStr,
                    source: source,
                    date: dateStr,
                    note: note,
                    month: inputMonth,
                    year: inputYear
                };
                window.Arcane.Data.income.unshift(newEntry);
            }

            // Save and Precision Recalculate
            localStorage.setItem('Arcane_Income', JSON.stringify(window.Arcane.Data.income));
            renderIncomeSystem();
            renderExpenseSystem();
            renderBudgetSystem(); // Update budgets if income changed
            renderAnalyticsSystem();

            // Instant Feedback Loop
            showToast(editingIncomeId ? t.toast_income_updated : t.toast_income_saved);

            // Subtle delay for visual digestion then close
            setTimeout(() => {
                if (btn) btn.disabled = false;
                addIncomeOverlay.classList.add('hidden');
                incomeForm.reset();
            }, 600);
        });
    }

    // --- Expense Form Submission ---
    const expenseForm = document.getElementById('expense-form');
    if (expenseForm) {
        const errorContainer = document.getElementById('expense-form-error');

        expenseForm.addEventListener('submit', (e) => {
            e.preventDefault();

            if (errorContainer) {
                errorContainer.classList.add('hidden');
                errorContainer.textContent = '';
            }

            const amountStr = document.getElementById('expense-amount').value;
            const amount = parseFloat(amountStr);
            const category = document.getElementById('expense-category').value;
            const dateStr = document.getElementById('expense-date').value;
            const note = document.getElementById('expense-note').value;

            const t = translations[AppProfile.activeLanguage];

            // 1. Validate Amount
            if (isNaN(amount) || amount <= 0) {
                if (errorContainer) {
                    errorContainer.textContent = t.error_enter_amount;
                    errorContainer.classList.remove('hidden');
                }
                return;
            }

            // 2. Validate Date belongs to Active Month
            let inputMonth = AppProfile.activeMonth + 1;
            let inputYear = AppProfile.activeYear;

            if (dateStr) {
                const [year, month, day] = dateStr.split('-').map(Number);
                if ((month - 1) !== AppProfile.activeMonth || year !== AppProfile.activeYear) {
                    if (errorContainer) {
                        errorContainer.textContent = t.error_date_mismatch;
                        errorContainer.classList.remove('hidden');
                    }
                    return;
                }
                inputMonth = month;
                inputYear = year;
            }

            // Disable button
            const btn = expenseForm.querySelector('.submit-btn');
            if (btn) btn.disabled = true;

            if (editingExpenseId) {
                const index = window.Arcane.Data.expense.findIndex(item => item.id === editingExpenseId);
                if (index !== -1) {
                    window.Arcane.Data.expense[index] = {
                        ...window.Arcane.Data.expense[index],
                        amount: amountStr,
                        category: category,
                        date: dateStr,
                        note: note,
                        month: inputMonth,
                        year: inputYear
                    };
                }
                editingExpenseId = null;
            } else {
                const newEntry = {
                    id: Date.now(),
                    amount: amountStr,
                    category: category,
                    date: dateStr,
                    note: note,
                    month: inputMonth,
                    year: inputYear
                };
                window.Arcane.Data.expense.push(newEntry);
            }

            localStorage.setItem('Arcane_Expense', JSON.stringify(window.Arcane.Data.expense));
            renderExpenseSystem();
            renderIncomeSystem();
            renderBudgetSystem(); // Trigger budget update
            renderAnalyticsSystem();

            // Instant Feedback Loop
            showToast(editingExpenseId ? t.toast_expense_updated : t.toast_expense_saved);

            setTimeout(() => {
                if (btn) btn.disabled = false;
                document.getElementById('add-expense-overlay').classList.add('hidden');
                expenseForm.reset();
            }, 600);
        });
    }

    // --- Toast Utility ---
    const showToast = (message, type = 'success') => {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type === 'error' ? 'error' : ''}`;

        // Simple icon based on type
        const icon = type === 'success' ? '✨' : '⚠️';

        toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
        container.appendChild(toast);

        // Auto remove from DOM after animation
        setTimeout(() => {
            toast.remove();
        }, 3000);
    };

    // --- BAG-11: PRODUCTION AUTH SYSTEM ---

    // ── Storage helpers ──────────────────────────────────────────────────────
    const AuthDB = {
        getAccounts: () => JSON.parse(localStorage.getItem('arcane_accounts') || '{}'),
        saveAccounts: (accounts) => localStorage.setItem('arcane_accounts', JSON.stringify(accounts)),
        getSession: () => JSON.parse(localStorage.getItem('arcane_active_session') || 'null'),
        saveSession: (session) => localStorage.setItem('arcane_active_session', JSON.stringify(session)),
        clearSession: () => localStorage.removeItem('arcane_active_session'),
        getDataKey: (userId) => `arcane_data_${userId}`,
        getUserData: (userId) => JSON.parse(localStorage.getItem(`arcane_data_${userId}`) || '{"income":[],"expense":[],"budgets":{}}'),
        saveUserData: (userId, data) => localStorage.setItem(`arcane_data_${userId}`, JSON.stringify(data)),
    };

    // ── Password hashing (SHA-256 via crypto.subtle) ─────────────────────────
    const hashPassword = async (password) => {
        const encoder = new TextEncoder();
        const data = encoder.encode(password + 'arcane_salt_v1');
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    };

    // ── Error helper ─────────────────────────────────────────────────────────
    const showAuthError = (elementId, message) => {
        const el = document.getElementById(elementId);
        if (el) {
            el.textContent = message;
            el.classList.remove('hidden');
        }
    };

    const clearAuthError = (elementId) => {
        const el = document.getElementById(elementId);
        if (el) el.classList.add('hidden');
    };

    const setSubmitLoading = (btnId, loading) => {
        const btn = document.getElementById(btnId);
        if (!btn) return;
        btn.disabled = loading;
        const span = btn.querySelector('span:first-child');
        const spinner = btn.querySelector('.btn-spinner');
        if (span) span.style.opacity = loading ? '0' : '1';
        if (spinner) spinner.classList.toggle('hidden', !loading);
    };

    // ── Auth data loading ─────────────────────────────────────────────────────
    const loadUserData = (userId) => {
        const userData = AuthDB.getUserData(userId);
        window.Arcane.Data.income = userData.income || [];
        window.Arcane.Data.expense = userData.expense || [];
        window.Arcane.Data.budgets = userData.budgets || {};
        // Update localStorage keys that the rest of the app reads
        localStorage.setItem('Arcane_Income', JSON.stringify(window.Arcane.Data.income));
        localStorage.setItem('Arcane_Expense', JSON.stringify(window.Arcane.Data.expense));
        localStorage.setItem('Arcane_Budgets', JSON.stringify(window.Arcane.Data.budgets));
    };

    const persistUserData = (userId) => {
        const data = {
            income: window.Arcane.Data.income,
            expense: window.Arcane.Data.expense,
            budgets: window.Arcane.Data.budgets,
        };
        AuthDB.saveUserData(userId, data);
    };

    // ── Migration detection ───────────────────────────────────────────────────
    const hasLegacyGuestData = () => {
        const income = JSON.parse(localStorage.getItem('Arcane_Income') || '[]');
        const expense = JSON.parse(localStorage.getItem('Arcane_Expense') || '[]');
        return (income.length > 0 || expense.length > 0);
    };

    const showMigrationPromptIfNeeded = () => {
        if (hasLegacyGuestData()) {
            const banner = document.getElementById('migration-banner');
            if (banner) banner.classList.remove('hidden');
        }
    };

    // ── After-login dashboard entry ───────────────────────────────────────────
    const enterDashboard = (session) => {
        AppProfile.userName = session.username;
        AppProfile.loginType = session.loginType;
        AppProfile.hasOnboarded = true;
        AppProfile.userMode = session.loginType === 'guest' ? 'guest' : 'premium';
        saveProfile();
        loadUserData(session.userId);

        // Patch saveData wrapper so finance data is also persisted per-user
        window._currentUserId = session.userId;

        showPage('income-system-surface');
        initializeSystemDashboard();

        const t = translations[AppProfile.activeLanguage];
        const greeting = session.loginType === 'guest'
            ? `${t.greeting}, ${session.username} 👋`
            : `${t.session_welcome} ${session.username}`;
        showToast(greeting);
    };

    // ── Login handler ─────────────────────────────────────────────────────────
    const handleLogin = async (username, password) => {
        const t = translations[AppProfile.activeLanguage];
        clearAuthError('login-error');

        if (!username) return showAuthError('login-error', t.err_username_required);
        if (!password) return showAuthError('login-error', t.err_password_required);

        setSubmitLoading('login-submit-btn', true);
        const accounts = AuthDB.getAccounts();

        // Slight delay to feel like a real auth request
        await new Promise(r => setTimeout(r, 400));

        const usernameLower = username.toLowerCase().trim();
        const account = accounts[usernameLower];
        if (!account) {
            setSubmitLoading('login-submit-btn', false);
            return showAuthError('login-error', t.err_invalid_credentials);
        }

        const hash = await hashPassword(password);
        if (hash !== account.passwordHash) {
            setSubmitLoading('login-submit-btn', false);
            return showAuthError('login-error', t.err_invalid_credentials);
        }

        const session = { userId: account.userId, username: account.displayName, loginType: 'account' };
        AuthDB.saveSession(session);
        // Apply saved language from account
        if (account.language) {
            AppProfile.activeLanguage = account.language;
            updateTranslations(account.language);
        }
        enterDashboard(session);
    };

    // ── Create account handler ────────────────────────────────────────────────
    const handleCreateAccount = async (username, password, confirm) => {
        const t = translations[AppProfile.activeLanguage];
        clearAuthError('signup-error');

        if (!username) return showAuthError('signup-error', t.err_username_required);
        if (!password) return showAuthError('signup-error', t.err_password_required);
        if (password.length < 6) return showAuthError('signup-error', t.err_short_password);
        if (password !== confirm) return showAuthError('signup-error', t.err_passwords_no_match);

        setSubmitLoading('signup-submit-btn', true);
        const accounts = AuthDB.getAccounts();

        await new Promise(r => setTimeout(r, 300));

        const usernameLower = username.toLowerCase().trim();
        if (accounts[usernameLower]) {
            setSubmitLoading('signup-submit-btn', false);
            return showAuthError('signup-error', t.err_username_taken);
        }

        const hash = await hashPassword(password);
        const userId = `user_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

        accounts[usernameLower] = {
            userId,
            displayName: username.trim(),
            passwordHash: hash,
            createdAt: new Date().toISOString(),
            language: AppProfile.activeLanguage,
        };
        AuthDB.saveAccounts(accounts);
        // Initialize empty finance data for this user
        AuthDB.saveUserData(userId, { income: [], expense: [], budgets: {} });

        const session = { userId, username: username.trim(), loginType: 'account' };
        AuthDB.saveSession(session);

        // Show migration prompt if legacy data exists
        showMigrationPromptIfNeeded();

        // If no migration prompt, go straight to dashboard
        const banner = document.getElementById('migration-banner');
        if (banner && !banner.classList.contains('hidden')) {
            // User sees migration prompt — wait for their choice
            setSubmitLoading('signup-submit-btn', false);
            // Switch back to login panel to show banner cleanly
            showAuthPanel('login');
        } else {
            enterDashboard(session);
            showToast(t.account_created);
        }
    };

    // ── Guest continue handler ────────────────────────────────────────────────
    const handleGuestContinue = () => {
        const session = { userId: 'guest', username: 'Guest', loginType: 'guest' };
        AuthDB.saveSession(session);
        // Guest uses legacy keys — data already there
        window.Arcane.Data.income = JSON.parse(localStorage.getItem('Arcane_Income') || '[]');
        window.Arcane.Data.expense = JSON.parse(localStorage.getItem('Arcane_Expense') || '[]');
        window.Arcane.Data.budgets = JSON.parse(localStorage.getItem('Arcane_Budgets') || '{}');
        window._currentUserId = 'guest';
        enterDashboard(session);
    };

    // ── Panel switcher ────────────────────────────────────────────────────────
    const showAuthPanel = (panel) => {
        const loginPanel = document.getElementById('auth-login-panel');
        const signupPanel = document.getElementById('auth-signup-panel');
        if (!loginPanel || !signupPanel) return;

        if (panel === 'login') {
            loginPanel.classList.add('active-panel');
            signupPanel.classList.remove('active-panel');
        } else {
            signupPanel.classList.add('active-panel');
            loginPanel.classList.remove('active-panel');
        }
    };

    // ── Logout (session-only clear) ───────────────────────────────────────────
    const handleLogout = () => {
        // Persist user's current data before clearing session
        if (window._currentUserId) {
            persistUserData(window._currentUserId);
        }
        AuthDB.clearSession();
        AppProfile.hasOnboarded = false;
        AppProfile.userName = '';
        saveProfile();
        location.reload(); // Clean slate, data still safe
    };

    // ── Password visibility toggle ────────────────────────────────────────────
    document.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.target;
            const input = document.getElementById(targetId);
            if (input) {
                input.type = input.type === 'password' ? 'text' : 'password';
            }
        });
    });

    // ── Wire up forms ─────────────────────────────────────────────────────────
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = document.getElementById('login-username').value;
            const password = document.getElementById('login-password').value;
            await handleLogin(username, password);
        });
    }

    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = document.getElementById('signup-username').value;
            const password = document.getElementById('signup-password').value;
            const confirm = document.getElementById('signup-confirm').value;
            await handleCreateAccount(username, password, confirm);
        });
    }

    const switchToSignup = document.getElementById('switch-to-signup');
    if (switchToSignup) switchToSignup.addEventListener('click', () => showAuthPanel('signup'));

    const switchToLogin = document.getElementById('switch-to-login');
    if (switchToLogin) switchToLogin.addEventListener('click', () => showAuthPanel('login'));

    const guestBtn = document.getElementById('continue-as-guest');
    if (guestBtn) guestBtn.addEventListener('click', handleGuestContinue);

    // Migration banner buttons
    const btnMigrate = document.getElementById('btn-migrate');
    if (btnMigrate) {
        btnMigrate.addEventListener('click', () => {
            const session = AuthDB.getSession();
            if (session) {
                // Copy legacy data into user's namespace
                const legacyData = {
                    income: JSON.parse(localStorage.getItem('Arcane_Income') || '[]'),
                    expense: JSON.parse(localStorage.getItem('Arcane_Expense') || '[]'),
                    budgets: JSON.parse(localStorage.getItem('Arcane_Budgets') || '{}'),
                };
                AuthDB.saveUserData(session.userId, legacyData);
            }
            const banner = document.getElementById('migration-banner');
            if (banner) banner.classList.add('hidden');
            const s = AuthDB.getSession();
            if (s) enterDashboard(s);
        });
    }

    const btnDismiss = document.getElementById('btn-dismiss-migration');
    if (btnDismiss) {
        btnDismiss.addEventListener('click', () => {
            const banner = document.getElementById('migration-banner');
            if (banner) banner.classList.add('hidden');
            const s = AuthDB.getSession();
            if (s) enterDashboard(s);
        });
    }

    // ── Menu toggle ───────────────────────────────────────────────────────────
    const sideMenuOverlay = document.getElementById('side-menu-overlay');

    if (document.getElementById('menu-toggle-btn')) {
        document.getElementById('menu-toggle-btn').addEventListener('click', () => {
            sideMenuOverlay.classList.remove('hidden');
        });
    }
    if (document.getElementById('close-side-menu')) {
        document.getElementById('close-side-menu').addEventListener('click', () => sideMenuOverlay.classList.add('hidden'));
    }

    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('click', () => {
            const tab = item.dataset.tab;
            if (tab) {
                const navTab = document.querySelector(`.nav-tab[data-tab="${tab}"]`);
                if (navTab) navTab.click();
                document.querySelectorAll('.menu-item').forEach(mi => mi.classList.remove('active'));
                item.classList.add('active');
                sideMenuOverlay.classList.add('hidden');
            } else if (item.dataset.action === 'go-home') {
                // BAG-12: Smart home routing — never show login when logged in
                const activeSession = AuthDB.getSession();
                if (activeSession && activeSession.userId) {
                    showPage('page-home-loggedin');
                    renderLoggedInHome();
                } else {
                    showPage('page-1');
                }
                sideMenuOverlay.classList.add('hidden');
            }
        });
    });

    if (document.getElementById('logout-btn')) {
        document.getElementById('logout-btn').addEventListener('click', () => {
            handleLogout();
        });
    }

    // ── renderLoggedInHome ────────────────────────────────────────────────────
    const renderLoggedInHome = () => {
        const session = AuthDB.getSession();
        if (session) {
            const nameEl = document.getElementById('home-user-name');
            if (nameEl) nameEl.textContent = session.username;
        }

        // Compute totals for the active month
        const monthKey = `${AppProfile.activeMonth}-${AppProfile.activeYear}`;
        const income = window.Arcane.Data.income || [];
        const expense = window.Arcane.Data.expense || [];

        const totalIncome = income
            .filter(e => {
                const d = new Date(e.date);
                return d.getMonth() === AppProfile.activeMonth && d.getFullYear() === AppProfile.activeYear;
            })
            .reduce((sum, e) => sum + (parseFloat(e.amount) || 0), 0);

        const totalExpense = expense
            .filter(e => {
                const d = new Date(e.date);
                return d.getMonth() === AppProfile.activeMonth && d.getFullYear() === AppProfile.activeYear;
            })
            .reduce((sum, e) => sum + (parseFloat(e.amount) || 0), 0);

        const balance = totalIncome - totalExpense;

        const fmt = (n) => n.toFixed(2);
        const incEl = document.getElementById('home-total-income');
        const expEl = document.getElementById('home-total-expense');
        const balEl = document.getElementById('home-balance');
        if (incEl) incEl.textContent = fmt(totalIncome);
        if (expEl) expEl.textContent = fmt(totalExpense);
        if (balEl) {
            balEl.textContent = fmt(balance);
            balEl.style.color = balance >= 0 ? 'var(--text-primary)' : '#EF4444';
        }
    };

    // Wire up home quick-action buttons
    document.querySelectorAll('.home-action-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.navTab;
            if (tab) {
                showPage('income-system-surface');
                initializeSystemDashboard();
                const navTab = document.querySelector(`.nav-tab[data-tab="${tab}"]`);
                if (navTab) navTab.click();
            }
        });
    });

    // ── Patch data save to persist per-user ───────────────────────────────────
    // Override localStorage writes to also mirror to user namespace
    const _origSetItem = localStorage.setItem.bind(localStorage);
    localStorage.setItem = function (key, value) {
        _origSetItem(key, value);
        if (window._currentUserId && (key === 'Arcane_Income' || key === 'Arcane_Expense' || key === 'Arcane_Budgets')) {
            persistUserData(window._currentUserId);
        }
    };

    initApp();
});
