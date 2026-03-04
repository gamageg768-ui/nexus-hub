def seed_database(db):
    from models import Category, Service

    categories_data = [
        {"name": "Productivity", "slug": "productivity", "icon": "⚡", "color": "#f59e0b", "description": "Tools to maximize efficiency and output", "order": 1},
        {"name": "Communication", "slug": "communication", "icon": "💬", "color": "#3b82f6", "description": "Connect and collaborate seamlessly", "order": 2},
        {"name": "Analytics", "slug": "analytics", "icon": "📊", "color": "#8b5cf6", "description": "Data insights and business intelligence", "order": 3},
        {"name": "Finance", "slug": "finance", "icon": "💰", "color": "#10b981", "description": "Financial management and accounting", "order": 4},
        {"name": "Marketing", "slug": "marketing", "icon": "📣", "color": "#ef4444", "description": "Grow your brand and reach customers", "order": 5},
        {"name": "Development", "slug": "development", "icon": "🛠️", "color": "#06b6d4", "description": "Developer tools and infrastructure", "order": 6},
        {"name": "HR & People", "slug": "hr", "icon": "👥", "color": "#ec4899", "description": "Human resources and team management", "order": 7},
        {"name": "Customer Support", "slug": "support", "icon": "🎯", "color": "#f97316", "description": "Delight your customers at scale", "order": 8},
        {"name": "Security", "slug": "security", "icon": "🔐", "color": "#64748b", "description": "Protect your data and systems", "order": 9},
        {"name": "Media & Content", "slug": "media", "icon": "🎨", "color": "#a855f7", "description": "Create and manage rich content", "order": 10},
        {"name": "Legal & Compliance", "slug": "legal", "icon": "⚖️", "color": "#14b8a6", "description": "Stay compliant and protected", "order": 11},
        {"name": "Infrastructure", "slug": "infrastructure", "icon": "☁️", "color": "#0ea5e9", "description": "Cloud and infrastructure services", "order": 12},
    ]

    categories = {}
    for cat_data in categories_data:
        cat = Category(**cat_data)
        db.session.add(cat)
        db.session.flush()
        categories[cat.slug] = cat.id

    services_data = [
        # Productivity
        {"name": "TaskFlow", "slug": "taskflow", "description": "Smart task management with AI prioritization", "url": "#", "icon": "✅", "category": "productivity", "featured": True, "badge": "Popular"},
        {"name": "NexusCalendar", "slug": "nexus-calendar", "description": "Intelligent scheduling and calendar sync", "url": "#", "icon": "📅", "category": "productivity", "featured": True},
        {"name": "DocHub", "slug": "dochub", "description": "Collaborative document creation and editing", "url": "#", "icon": "📄", "category": "productivity", "badge": "New"},
        {"name": "TimeTracker Pro", "slug": "timetracker", "description": "Automated time tracking and reporting", "url": "#", "icon": "⏱️", "category": "productivity"},
        {"name": "WorkflowAI", "slug": "workflow-ai", "description": "Automate repetitive workflows with AI", "url": "#", "icon": "🤖", "category": "productivity", "featured": True, "badge": "Beta"},
        {"name": "NotePad Ultra", "slug": "notepad-ultra", "description": "Rich note-taking with AI summarization", "url": "#", "icon": "📝", "category": "productivity"},
        {"name": "MindMap Studio", "slug": "mindmap", "description": "Visual brainstorming and idea mapping", "url": "#", "icon": "🧠", "category": "productivity"},
        {"name": "ProjectPilot", "slug": "projectpilot", "description": "End-to-end project lifecycle management", "url": "#", "icon": "🚀", "category": "productivity"},
        {"name": "FocusMode", "slug": "focusmode", "description": "Deep work sessions with Pomodoro AI", "url": "#", "icon": "🎯", "category": "productivity"},
        {"name": "KnowledgeBase", "slug": "knowledgebase", "description": "Centralized company wiki and documentation", "url": "#", "icon": "📚", "category": "productivity"},

        # Communication
        {"name": "NexusChat", "slug": "nexuschat", "description": "Real-time messaging with AI threading", "url": "#", "icon": "💬", "category": "communication", "featured": True, "badge": "Popular"},
        {"name": "VideoConf Pro", "slug": "videoconf", "description": "HD video conferencing up to 1000 participants", "url": "#", "icon": "📹", "category": "communication"},
        {"name": "MailNexus", "slug": "mailnexus", "description": "Smart email with AI drafting and sorting", "url": "#", "icon": "📧", "category": "communication"},
        {"name": "TeamVoice", "slug": "teamvoice", "description": "VoIP and virtual phone system", "url": "#", "icon": "📞", "category": "communication"},
        {"name": "BroadcastHub", "slug": "broadcast", "description": "Company-wide announcements and newsroom", "url": "#", "icon": "📢", "category": "communication"},
        {"name": "ForumConnect", "slug": "forum", "description": "Internal Q&A and discussion platform", "url": "#", "icon": "🗣️", "category": "communication"},
        {"name": "PulseBoard", "slug": "pulseboard", "description": "Team mood and engagement tracker", "url": "#", "icon": "💓", "category": "communication", "badge": "New"},
        {"name": "AsyncVideo", "slug": "asyncvideo", "description": "Async video messages and screen recording", "url": "#", "icon": "🎥", "category": "communication"},
        {"name": "WebinarPro", "slug": "webinar", "description": "Host large-scale webinars and events", "url": "#", "icon": "🎙️", "category": "communication"},
        {"name": "TranslateFlow", "slug": "translate", "description": "Real-time translation for global teams", "url": "#", "icon": "🌐", "category": "communication"},

        # Analytics
        {"name": "DataLens", "slug": "datalens", "description": "Business intelligence dashboards", "url": "#", "icon": "🔍", "category": "analytics", "featured": True},
        {"name": "RevenueScope", "slug": "revenuescope", "description": "Revenue analytics and forecasting", "url": "#", "icon": "📈", "category": "analytics", "featured": True},
        {"name": "UserInsights", "slug": "userinsights", "description": "Customer behavior and journey analytics", "url": "#", "icon": "👤", "category": "analytics"},
        {"name": "PipelineMetrics", "slug": "pipeline-metrics", "description": "Sales pipeline health and velocity", "url": "#", "icon": "📊", "category": "analytics"},
        {"name": "ChurnPredictor", "slug": "churn", "description": "AI-powered customer churn prediction", "url": "#", "icon": "⚠️", "category": "analytics", "badge": "AI"},
        {"name": "KPICommand", "slug": "kpi", "description": "Real-time KPI monitoring center", "url": "#", "icon": "🎯", "category": "analytics"},
        {"name": "DataWarehouse", "slug": "datawarehouse", "description": "Centralized data storage and ETL", "url": "#", "icon": "🏗️", "category": "analytics"},
        {"name": "A/B TestLab", "slug": "ab-test", "description": "Experimentation and split testing platform", "url": "#", "icon": "🧪", "category": "analytics"},
        {"name": "SentimentAI", "slug": "sentiment", "description": "NLP-powered feedback sentiment analysis", "url": "#", "icon": "💡", "category": "analytics", "badge": "AI"},
        {"name": "WebAnalytics", "slug": "webanalytics", "description": "Privacy-first website analytics", "url": "#", "icon": "🌐", "category": "analytics"},

        # Finance
        {"name": "ExpenseIQ", "slug": "expenseiq", "description": "Smart expense tracking and approvals", "url": "#", "icon": "💳", "category": "finance", "featured": True},
        {"name": "InvoiceGen", "slug": "invoicegen", "description": "Automated invoicing and billing", "url": "#", "icon": "🧾", "category": "finance"},
        {"name": "PayrollNexus", "slug": "payroll", "description": "Global payroll processing and compliance", "url": "#", "icon": "💰", "category": "finance"},
        {"name": "BudgetBot", "slug": "budgetbot", "description": "AI-assisted budget planning and tracking", "url": "#", "icon": "📋", "category": "finance", "badge": "AI"},
        {"name": "TaxNavigator", "slug": "tax", "description": "Tax management and filing assistant", "url": "#", "icon": "📑", "category": "finance"},
        {"name": "TreasuryVault", "slug": "treasury", "description": "Cash flow and treasury management", "url": "#", "icon": "🏦", "category": "finance"},
        {"name": "ContractPay", "slug": "contractpay", "description": "Contractor payments and 1099 management", "url": "#", "icon": "📃", "category": "finance"},
        {"name": "AuditTrail", "slug": "audittrail", "description": "Financial audit logs and compliance", "url": "#", "icon": "🔍", "category": "finance"},
        {"name": "EquityManager", "slug": "equity", "description": "Cap table and equity management", "url": "#", "icon": "📊", "category": "finance"},

        # Marketing
        {"name": "CampaignForge", "slug": "campaignforge", "description": "Multi-channel marketing campaign builder", "url": "#", "icon": "🎯", "category": "marketing", "featured": True},
        {"name": "ContentAI", "slug": "contentai", "description": "AI content generation and optimization", "url": "#", "icon": "✍️", "category": "marketing", "badge": "AI"},
        {"name": "SEOMatrix", "slug": "seo", "description": "SEO analysis, tracking and recommendations", "url": "#", "icon": "🔎", "category": "marketing"},
        {"name": "SocialPulse", "slug": "social", "description": "Social media scheduling and analytics", "url": "#", "icon": "📱", "category": "marketing"},
        {"name": "EmailBlast", "slug": "emailblast", "description": "Email marketing with smart segmentation", "url": "#", "icon": "📨", "category": "marketing"},
        {"name": "LandingCraft", "slug": "landing", "description": "No-code landing page builder", "url": "#", "icon": "🖥️", "category": "marketing", "badge": "New"},
        {"name": "InfluencerHub", "slug": "influencer", "description": "Influencer discovery and campaign management", "url": "#", "icon": "⭐", "category": "marketing"},
        {"name": "AdOptimizer", "slug": "ad-optimizer", "description": "PPC ad management and bidding AI", "url": "#", "icon": "📣", "category": "marketing", "badge": "AI"},
        {"name": "CRMNexus", "slug": "crm", "description": "Full-featured customer relationship management", "url": "#", "icon": "🤝", "category": "marketing"},
        {"name": "ReferralEngine", "slug": "referral", "description": "Referral program creation and tracking", "url": "#", "icon": "🔗", "category": "marketing"},

        # Development
        {"name": "CodeVault", "slug": "codevault", "description": "Git repository hosting and CI/CD", "url": "#", "icon": "💻", "category": "development", "featured": True},
        {"name": "APIGateway", "slug": "api-gateway", "description": "API management, throttling and analytics", "url": "#", "icon": "🔌", "category": "development"},
        {"name": "MonitorOps", "slug": "monitorops", "description": "Application monitoring and alerting", "url": "#", "icon": "📡", "category": "development"},
        {"name": "DevSandbox", "slug": "sandbox", "description": "Isolated dev environments in seconds", "url": "#", "icon": "📦", "category": "development", "badge": "New"},
        {"name": "LogStream", "slug": "logstream", "description": "Centralized log aggregation and search", "url": "#", "icon": "📋", "category": "development"},
        {"name": "FeatureFlags", "slug": "featureflags", "description": "Feature flag management and rollouts", "url": "#", "icon": "🚩", "category": "development"},
        {"name": "DocAPI", "slug": "docapi", "description": "Auto-generated API documentation", "url": "#", "icon": "📖", "category": "development"},
        {"name": "TestRunner", "slug": "testrunner", "description": "Automated testing and quality assurance", "url": "#", "icon": "🧪", "category": "development"},
        {"name": "DBAdmin", "slug": "dbadmin", "description": "Visual database management interface", "url": "#", "icon": "🗄️", "category": "development"},

        # HR & People
        {"name": "HireIQ", "slug": "hireiq", "description": "AI-powered recruitment and ATS", "url": "#", "icon": "🎓", "category": "hr", "featured": True, "badge": "AI"},
        {"name": "OnboardFlow", "slug": "onboard", "description": "Automated employee onboarding journeys", "url": "#", "icon": "🚀", "category": "hr"},
        {"name": "PerfReview", "slug": "perfreview", "description": "360° performance reviews and OKRs", "url": "#", "icon": "⭐", "category": "hr"},
        {"name": "LeaveManager", "slug": "leave", "description": "Leave requests and absence tracking", "url": "#", "icon": "🏖️", "category": "hr"},
        {"name": "OrgChart", "slug": "orgchart", "description": "Dynamic org chart and directory", "url": "#", "icon": "🏢", "category": "hr"},
        {"name": "LearningPath", "slug": "learning", "description": "Employee training and development LMS", "url": "#", "icon": "📚", "category": "hr", "badge": "New"},
        {"name": "BenefitsPortal", "slug": "benefits", "description": "Employee benefits management and enrollment", "url": "#", "icon": "❤️", "category": "hr"},
        {"name": "CultureScore", "slug": "culture", "description": "Culture health and eNPS tracking", "url": "#", "icon": "🌟", "category": "hr"},

        # Customer Support
        {"name": "SupportDesk", "slug": "supportdesk", "description": "Omnichannel helpdesk with AI routing", "url": "#", "icon": "🎧", "category": "support", "featured": True},
        {"name": "ChatAssist", "slug": "chatassist", "description": "AI-powered live chat widget", "url": "#", "icon": "💬", "category": "support", "badge": "AI"},
        {"name": "KBBuilder", "slug": "kb-builder", "description": "Self-service knowledge base builder", "url": "#", "icon": "📖", "category": "support"},
        {"name": "TicketFlow", "slug": "ticketflow", "description": "Ticket management and SLA tracking", "url": "#", "icon": "🎫", "category": "support"},
        {"name": "NPS Tracker", "slug": "nps", "description": "Net Promoter Score surveys and insights", "url": "#", "icon": "📊", "category": "support"},
        {"name": "CallCenter IQ", "slug": "callcenter", "description": "Cloud contact center with AI coaching", "url": "#", "icon": "☎️", "category": "support"},
        {"name": "FeedbackLoop", "slug": "feedback", "description": "In-app feedback collection and triage", "url": "#", "icon": "🔄", "category": "support"},
        {"name": "StatusPage", "slug": "statuspage", "description": "Public status page and incident comms", "url": "#", "icon": "✅", "category": "support", "badge": "New"},

        # Security
        {"name": "SecureVault", "slug": "securevault", "description": "Secrets management and credential store", "url": "#", "icon": "🔐", "category": "security", "featured": True},
        {"name": "AccessControl", "slug": "access", "description": "Identity and access management (IAM)", "url": "#", "icon": "🛡️", "category": "security"},
        {"name": "ThreatRadar", "slug": "threat", "description": "Real-time threat detection and response", "url": "#", "icon": "⚡", "category": "security", "badge": "AI"},
        {"name": "ComplianceCheck", "slug": "compliance", "description": "SOC2, GDPR, HIPAA compliance dashboard", "url": "#", "icon": "✔️", "category": "security"},
        {"name": "AuditLog", "slug": "auditlog", "description": "Immutable audit logs for all actions", "url": "#", "icon": "📋", "category": "security"},
        {"name": "PenTest AI", "slug": "pentest", "description": "Automated security vulnerability scanning", "url": "#", "icon": "🔍", "category": "security", "badge": "Beta"},
        {"name": "SSO Manager", "slug": "sso", "description": "Single sign-on and MFA management", "url": "#", "icon": "🔑", "category": "security"},

        # Media & Content
        {"name": "StudioCreate", "slug": "studio", "description": "Full creative suite for digital assets", "url": "#", "icon": "🎨", "category": "media", "featured": True},
        {"name": "VideoEditor", "slug": "video-editor", "description": "Cloud video editing with AI cuts", "url": "#", "icon": "🎬", "category": "media", "badge": "AI"},
        {"name": "AssetLibrary", "slug": "assets", "description": "Digital asset management and CDN", "url": "#", "icon": "🖼️", "category": "media"},
        {"name": "PodcastStudio", "slug": "podcast", "description": "Record, edit and publish podcasts", "url": "#", "icon": "🎙️", "category": "media", "badge": "New"},
        {"name": "BlogEngine", "slug": "blog", "description": "Headless CMS and blog publishing", "url": "#", "icon": "✍️", "category": "media"},
        {"name": "ImageAI", "slug": "imageai", "description": "AI image generation and editing", "url": "#", "icon": "🖌️", "category": "media", "badge": "AI"},
        {"name": "BrandKit", "slug": "brandkit", "description": "Brand guidelines and asset templates", "url": "#", "icon": "💎", "category": "media"},

        # Legal & Compliance
        {"name": "ContractIQ", "slug": "contractiq", "description": "AI contract review and management", "url": "#", "icon": "📜", "category": "legal", "featured": True, "badge": "AI"},
        {"name": "ESignature", "slug": "esign", "description": "Legally binding electronic signatures", "url": "#", "icon": "✍️", "category": "legal"},
        {"name": "PolicyManager", "slug": "policy", "description": "Company policy creation and acknowledgment", "url": "#", "icon": "📋", "category": "legal"},
        {"name": "GDPRKit", "slug": "gdpr", "description": "GDPR compliance tools and consent management", "url": "#", "icon": "🇪🇺", "category": "legal"},
        {"name": "RiskMatrix", "slug": "risk", "description": "Enterprise risk assessment and tracking", "url": "#", "icon": "⚠️", "category": "legal"},
        {"name": "LegalVault", "slug": "legal-vault", "description": "Secure legal document storage", "url": "#", "icon": "🏛️", "category": "legal"},

        # Infrastructure
        {"name": "CloudOrchestrator", "slug": "cloud", "description": "Multi-cloud resource management", "url": "#", "icon": "☁️", "category": "infrastructure", "featured": True},
        {"name": "ContainerHub", "slug": "containers", "description": "Kubernetes orchestration simplified", "url": "#", "icon": "🐳", "category": "infrastructure"},
        {"name": "CDN Nexus", "slug": "cdn", "description": "Global content delivery network", "url": "#", "icon": "🌍", "category": "infrastructure"},
        {"name": "BackupVault", "slug": "backup", "description": "Automated backup and disaster recovery", "url": "#", "icon": "💾", "category": "infrastructure"},
        {"name": "NetworkOps", "slug": "network", "description": "Network monitoring and management", "url": "#", "icon": "🕸️", "category": "infrastructure"},
        {"name": "StoragePro", "slug": "storage", "description": "Object and block storage service", "url": "#", "icon": "🗄️", "category": "infrastructure"},
        {"name": "LoadBalancer", "slug": "loadbalancer", "description": "Intelligent traffic distribution", "url": "#", "icon": "⚖️", "category": "infrastructure", "badge": "New"},
    ]

    for s in services_data:
        service = Service(
            name=s['name'],
            slug=s['slug'],
            description=s['description'],
            url=s.get('url', '#'),
            icon=s.get('icon', '📦'),
            category_id=categories[s['category']],
            featured=s.get('featured', False),
            badge=s.get('badge', '')
        )
        db.session.add(service)

    db.session.commit()
    print(f"Seeded {len(services_data)} services in {len(categories_data)} categories")
