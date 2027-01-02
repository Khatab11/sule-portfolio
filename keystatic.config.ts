import { config, fields, collection, singleton } from '@keystatic/core';

export default config({
  storage:
    process.env.NODE_ENV === 'development'
      ? { kind: 'local' }
      : { kind: 'cloud' },

  cloud: {
    project: 'sule-website/sule-portfolio',
  },

  ui: {
    brand: { name: 'Şule B. T. Portfolio' },
    navigation: {
      Content: ['blog', 'blogTr', 'publications', 'researchTracks', 'scales'],
      CV: ['education', 'appointments', 'projects', 'adminRoles', 'service', 'awards', 'teaching'],
      Site: ['academicProfiles', 'navLinks', 'siteSettings'],
      Submissions: ['submissions'],
    },
  },

  singletons: {
    siteSettings: singleton({
      label: 'Site Settings',
      path: 'src/content/site-settings/settings',
      format: { data: 'json' },
      schema: {
        name: fields.text({ label: 'Name', validation: { isRequired: true } }),
        title: fields.text({ label: 'Title / Headline', validation: { isRequired: true } }),
        bio: fields.text({ label: 'Bio', multiline: true }),
        institution: fields.text({ label: 'Institution' }),
        heroImage: fields.image({
          label: 'Homepage hero photo',
          directory: 'public/images',
          publicPath: '/images/',
        }),
        heroGreeting: fields.text({ label: 'Homepage greeting (e.g. "Hey, I\'m Şule 👋")' }),
        heroSubtitle: fields.text({ label: 'Homepage subtitle', multiline: true }),
        welcomeMessage: fields.text({ label: 'Welcome typewriter message', multiline: true }),
        cvHeroImage: fields.image({
          label: 'CV page hero photo',
          directory: 'public/images',
          publicPath: '/images/',
        }),
        contactHeroImage: fields.image({
          label: 'Contact page hero photo',
          directory: 'public/images',
          publicPath: '/images/',
        }),
        publicationsHeroImage: fields.image({
          label: 'Publications page hero photo',
          directory: 'public/images',
          publicPath: '/images/',
        }),
        email: fields.text({ label: 'Email' }),
        phone: fields.text({ label: 'Phone' }),
        address: fields.text({ label: 'Full address', multiline: true }),
        officeLocation: fields.text({ label: 'Office location short line' }),
        hIndex: fields.text({ label: 'H-index (for CV hero)' }),
        citations: fields.text({ label: 'Citations count' }),
        publicationCount: fields.text({ label: 'Publications count (e.g. "90+")' }),
        publishesAs: fields.text({ label: 'Publishing name (e.g. "Tosuntaş, Ş. B.")' }),
        metricsNote: fields.text({ label: 'Metrics source and date' }),
        footerText: fields.text({ label: 'Footer copyright text', multiline: true }),
        footerTagline: fields.text({ label: 'Footer tagline (e.g. department)' }),
        // Turkish versions, shown on the /tr pages. Empty fields fall back to the text above.
        titleTr: fields.text({ label: 'Title / Headline (Türkçe)' }),
        heroGreetingTr: fields.text({ label: 'Homepage greeting (Türkçe)' }),
        heroSubtitleTr: fields.text({ label: 'Homepage subtitle (Türkçe)', multiline: true }),
        welcomeMessageTr: fields.text({ label: 'Welcome typewriter message (Türkçe)', multiline: true }),
        metricsNoteTr: fields.text({ label: 'Metrics source and date (Türkçe)' }),
        footerTextTr: fields.text({ label: 'Footer copyright text (Türkçe)', multiline: true }),
        footerTaglineTr: fields.text({ label: 'Footer tagline (Türkçe)' }),
      },
    }),
  },

  collections: {
    blog: collection({
      label: 'Blog posts',
      slugField: 'title',
      path: 'src/content/blog/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        date: fields.date({ label: 'Date' }),
        description: fields.text({ label: 'Description', multiline: true }),
        image: fields.image({
          label: 'Cover image',
          directory: 'public/images',
          publicPath: '/images/',
        }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags',
          itemLabel: (p) => p.value,
        }),
        draft: fields.checkbox({ label: 'Draft', defaultValue: false }),
        content: fields.markdoc({ label: 'Content' }),
      },
    }),

    // Turkish translations of blog posts. Give a translation the same slug (file name) as the
    // English post it translates; posts without a translation are shown in English on /tr.
    blogTr: collection({
      label: 'Blog posts (Türkçe)',
      slugField: 'title',
      path: 'src/content/blog-tr/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        date: fields.date({ label: 'Date' }),
        description: fields.text({ label: 'Description', multiline: true }),
        image: fields.image({
          label: 'Cover image',
          directory: 'public/images',
          publicPath: '/images/',
        }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags',
          itemLabel: (p) => p.value,
        }),
        draft: fields.checkbox({ label: 'Draft', defaultValue: false }),
        content: fields.markdoc({ label: 'Content' }),
      },
    }),

    publications: collection({
      label: 'Publications',
      slugField: 'title',
      path: 'src/content/publications/*',
      format: { data: 'yaml' },
      columns: ['year', 'journal'],
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        journal: fields.text({ label: 'Journal' }),
        year: fields.integer({ label: 'Year' }),
        doi: fields.text({ label: 'DOI URL' }),
        note: fields.text({ label: 'Note (co-authors, etc.)' }),
        noteTr: fields.text({ label: 'Note (Türkçe)' }),
        desc: fields.text({ label: 'Description', multiline: true }),
        descTr: fields.text({ label: 'Description (Türkçe)', multiline: true }),
        isBook: fields.checkbox({ label: 'Is book or book chapter', defaultValue: false }),
        authors: fields.text({ label: 'Authors (APA style)' }),
        detail: fields.text({ label: 'Volume, issue, pages' }),
        url: fields.text({ label: 'Link, if there is no DOI' }),
        index: fields.text({ label: 'Index label (SSCI, ESCI, TR Dizin, Scopus)' }),
        pubType: fields.select({
          label: 'Publication type',
          options: [
            { label: 'Journal article', value: 'article' },
            { label: 'Book chapter', value: 'chapter' },
            { label: 'Book', value: 'book' },
          ],
          defaultValue: 'article',
        }),
        trackId: fields.select({
          label: 'Research track',
          options: [
            { label: '— None —', value: '' },
            { label: 'Sofalizing', value: 'sofalizing' },
            { label: 'Sharenting', value: 'sharenting' },
            { label: 'Phubbing', value: 'phubbing' },
            { label: 'Social Media Addiction', value: 'social-media-addiction' },
            { label: 'Technology in Education', value: 'technology-in-education' },
          ],
          defaultValue: '',
        }),
        featured: fields.checkbox({ label: 'Featured on homepage', defaultValue: false }),
        order: fields.integer({ label: 'Display order', defaultValue: 0 }),
        ref: fields.text({ label: 'CV citation reference (authors, year)' }),
        cvSection: fields.select({
          label: 'CV Selected Publications section',
          options: [
            { label: '— Not shown on CV —', value: 'none' },
            { label: 'Digital Psychology', value: 'digital' },
            { label: 'Educational Technology', value: 'edtech' },
            { label: 'Books', value: 'book' },
          ],
          defaultValue: 'none',
        }),
      },
    }),

    researchTracks: collection({
      label: 'Research tracks',
      slugField: 'title',
      path: 'src/content/research-tracks/*',
      format: { data: 'yaml' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        titleTr: fields.text({ label: 'Title (Türkçe)' }),
        definition: fields.text({ label: 'Definition', multiline: true }),
        definitionTr: fields.text({ label: 'Definition (Türkçe)', multiline: true }),
        img: fields.image({
          label: 'Image',
          directory: 'public/images',
          publicPath: '/images/',
        }),
        pubLink: fields.text({ label: 'Publications anchor / link' }),
        desc: fields.text({ label: 'Description', multiline: true }),
        descTr: fields.text({ label: 'Description (Türkçe)', multiline: true }),
        order: fields.integer({ label: 'Order', defaultValue: 0 }),
      },
    }),

    scales: collection({
      label: 'Scales',
      slugField: 'name',
      path: 'src/content/scales/*',
      format: { data: 'yaml' },
      columns: ['citation'],
      schema: {
        name: fields.slug({ name: { label: 'Scale name' } }),
        nameTr: fields.text({ label: 'Scale name (Türkçe)' }),
        desc: fields.text({ label: 'What it measures', multiline: true }),
        descTr: fields.text({ label: 'What it measures (Türkçe)', multiline: true }),
        citation: fields.text({ label: 'Source article (APA)', multiline: true }),
        doi: fields.text({ label: 'DOI URL' }),
        order: fields.integer({ label: 'Order', defaultValue: 0 }),
      },
    }),

    education: collection({
      label: 'Education',
      slugField: 'degree',
      path: 'src/content/education/*',
      format: { data: 'yaml' },
      schema: {
        degree: fields.slug({ name: { label: 'Degree' } }),
        degreeTr: fields.text({ label: 'Degree (Türkçe)' }),
        institution: fields.text({ label: 'Institution' }),
        institutionTr: fields.text({ label: 'Institution (Türkçe)' }),
        department: fields.text({ label: 'Department' }),
        departmentTr: fields.text({ label: 'Department (Türkçe)' }),
        period: fields.text({ label: 'Period (e.g. 2010 – 2014)' }),
        periodTr: fields.text({ label: 'Period (Türkçe, only if it contains words)' }),
        thesis: fields.text({ label: 'Thesis', multiline: true }),
        thesisTr: fields.text({ label: 'Thesis (Türkçe)', multiline: true }),
        logo: fields.image({
          label: 'Logo',
          directory: 'public/images',
          publicPath: '/images/',
        }),
        initials: fields.text({ label: 'Initials fallback' }),
        order: fields.integer({ label: 'Order', defaultValue: 0 }),
      },
    }),

    appointments: collection({
      label: 'Appointments',
      slugField: 'role',
      path: 'src/content/appointments/*',
      format: { data: 'yaml' },
      schema: {
        role: fields.slug({ name: { label: 'Role' } }),
        roleTr: fields.text({ label: 'Role (Türkçe)' }),
        institution: fields.text({ label: 'Institution' }),
        institutionTr: fields.text({ label: 'Institution (Türkçe)' }),
        period: fields.text({ label: 'Period' }),
        periodTr: fields.text({ label: 'Period (Türkçe, only if it contains words)' }),
        current: fields.checkbox({ label: 'Current', defaultValue: false }),
        logo: fields.image({
          label: 'Logo',
          directory: 'public/images',
          publicPath: '/images/',
        }),
        initials: fields.text({ label: 'Initials fallback' }),
        order: fields.integer({ label: 'Order', defaultValue: 0 }),
      },
    }),

    adminRoles: collection({
      label: 'Administrative roles',
      slugField: 'role',
      path: 'src/content/admin-roles/*',
      format: { data: 'yaml' },
      schema: {
        role: fields.slug({ name: { label: 'Role' } }),
        roleTr: fields.text({ label: 'Role (Türkçe)' }),
        institution: fields.text({ label: 'Institution' }),
        institutionTr: fields.text({ label: 'Institution (Türkçe)' }),
        period: fields.text({ label: 'Period' }),
        periodTr: fields.text({ label: 'Period (Türkçe, only if it contains words)' }),
        order: fields.integer({ label: 'Order', defaultValue: 0 }),
      },
    }),

    awards: collection({
      label: 'Awards',
      slugField: 'title',
      path: 'src/content/awards/*',
      format: { data: 'yaml' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        titleTr: fields.text({ label: 'Title (Türkçe)' }),
        issuer: fields.text({ label: 'Issuer' }),
        issuerTr: fields.text({ label: 'Issuer (Türkçe)' }),
        year: fields.text({ label: 'Year' }),
        yearTr: fields.text({ label: 'Year (Türkçe, only if it contains words)' }),
        desc: fields.text({ label: 'Description', multiline: true }),
        descTr: fields.text({ label: 'Description (Türkçe)', multiline: true }),
        image: fields.image({
          label: 'Photo',
          directory: 'public/images',
          publicPath: '/images/',
        }),
        type: fields.select({
          label: 'Type',
          options: [
            { label: 'University', value: 'university' },
            { label: 'TÜBİTAK', value: 'tubitak' },
            { label: 'Fellowship', value: 'fellowship' },
          ],
          defaultValue: 'university',
        }),
        order: fields.integer({ label: 'Order', defaultValue: 0 }),
      },
    }),

    projects: collection({
      label: 'Research projects',
      slugField: 'title',
      path: 'src/content/projects/*',
      format: { data: 'yaml' },
      columns: ['role', 'period'],
      schema: {
        title: fields.slug({ name: { label: 'Title (original language)' } }),
        titleEn: fields.text({ label: 'Title in English' }),
        funder: fields.text({ label: 'Funder / programme' }),
        funderTr: fields.text({ label: 'Funder / programme (Türkçe)' }),
        role: fields.text({ label: 'Role (Principal Investigator, Researcher)' }),
        roleTr: fields.text({ label: 'Role (Türkçe)' }),
        period: fields.text({ label: 'Period' }),
        order: fields.integer({ label: 'Order', defaultValue: 0 }),
      },
    }),

    service: collection({
      label: 'Editorial and reviewing',
      slugField: 'role',
      path: 'src/content/service/*',
      format: { data: 'yaml' },
      columns: ['venue', 'period'],
      schema: {
        role: fields.slug({ name: { label: 'Role' } }),
        roleTr: fields.text({ label: 'Role (Türkçe)' }),
        venue: fields.text({ label: 'Journal / organisation', multiline: true }),
        venueTr: fields.text({ label: 'Journal / organisation (Türkçe)', multiline: true }),
        period: fields.text({ label: 'Period' }),
        periodTr: fields.text({ label: 'Period (Türkçe, only if it contains words)' }),
        desc: fields.text({ label: 'Note' }),
        descTr: fields.text({ label: 'Note (Türkçe)' }),
        url: fields.text({ label: 'Link (optional)' }),
        order: fields.integer({ label: 'Order', defaultValue: 0 }),
      },
    }),

    teaching: collection({
      label: 'Teaching',
      slugField: 'title',
      path: 'src/content/teaching/*',
      format: { data: 'yaml' },
      schema: {
        title: fields.slug({ name: { label: 'Course' } }),
        titleTr: fields.text({ label: 'Course (Türkçe)' }),
        category: fields.select({
          label: 'Category',
          options: [
            { label: 'Designed', value: 'designed' },
            { label: 'Taught', value: 'taught' },
          ],
          defaultValue: 'taught',
        }),
        level: fields.text({ label: 'Level' }),
        levelTr: fields.text({ label: 'Level (Türkçe)' }),
        order: fields.integer({ label: 'Order', defaultValue: 0 }),
      },
    }),

    academicProfiles: collection({
      label: 'Academic profiles',
      slugField: 'label',
      path: 'src/content/academic-profiles/*',
      format: { data: 'yaml' },
      schema: {
        label: fields.slug({ name: { label: 'Label' } }),
        labelTr: fields.text({ label: 'Label (Türkçe)' }),
        href: fields.text({ label: 'URL' }),
        desc: fields.text({ label: 'Description' }),
        descTr: fields.text({ label: 'Description (Türkçe)' }),
        icon: fields.text({ label: 'Icon (svg path d or key)' }),
        order: fields.integer({ label: 'Order', defaultValue: 0 }),
      },
    }),

    navLinks: collection({
      label: 'Navigation links',
      slugField: 'label',
      path: 'src/content/nav-links/*',
      format: { data: 'yaml' },
      schema: {
        label: fields.slug({ name: { label: 'Label' } }),
        labelTr: fields.text({ label: 'Label (Türkçe)' }),
        href: fields.text({ label: 'Href' }),
        order: fields.integer({ label: 'Order', defaultValue: 0 }),
      },
    }),

    submissions: collection({
      label: 'Form submissions (read-only)',
      slugField: 'subject',
      path: 'src/content/submissions/*',
      format: { contentField: 'message' },
      columns: ['name', 'email'],
      schema: {
        subject: fields.slug({ name: { label: 'Subject' } }),
        name: fields.text({ label: 'Name' }),
        email: fields.text({ label: 'Email' }),
        receivedAt: fields.datetime({ label: 'Received at' }),
        message: fields.markdoc({ label: 'Message' }),
      },
    }),
  },
});
