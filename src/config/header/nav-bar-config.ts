export interface NavItem {
    id: string;
    label: string;
    href?: string;
    description?: string;
    children?: NavItem[];
}

export const navigationData: NavItem[] = [
    {
        id: 'despre',
        label: 'Despre',
        href: '/about',
    },
    {
        id: 'news',
        label: 'Noutăți',
        href: '/news',
        description: 'Aici sunt toate noutățile publicate',
        children: [
            {
                id: 'vacant-jobs',
                label: 'Funcții vacante',
                href: 'news/vacant-jobs'
            },
            {
                id: 'international',
                label: 'Internațional',
                href: 'news/international'
            },
            {
                id: 'research',
                label: 'Cercetare',
                href: 'news/research'
            }
        ]
    },
    {
        id: 'facultati',
        label: 'Facultăți',
        href: '/faculties',
        description: 'Descoperă programele noastre de studii și cercetare.',
        children: [
            {
                id: 'litere',
                label: 'Facultatea de Litere',
                href: '/facultati/litere',
                description: 'Filologie, limbi moderne și comunicare.',
                children: [
                    {
                        id: 'licenta-litere',
                        label: 'Programe de Licență',
                        href: '/facultati/litere/licenta',
                        children: [
                            {
                                id: 'drept',
                                label: 'Facultatea de Drept',
                                href: '/facultati/drept',
                            },
                            {
                                id: 'drept',
                                label: 'Facultatea de Drept',
                                href: '/facultati/drept',
                            }, {
                                id: 'drept',
                                label: 'Facultatea de Drept',
                                href: '/facultati/drept',
                            },
                            {
                                id: 'drept',
                                label: 'Facultatea de Drept',
                                href: '/facultati/drept',
                            }, {
                                id: 'drept',
                                label: 'Facultatea de Drept',
                                href: '/facultati/drept',
                            },
                            {
                                id: 'ro-en', label: 'Limba și literatura română - engleză', href: '/facultati/litere/licenta/ro-en',
                                children: [
                                    {
                                        id: 'licenta-litere',
                                        label: 'Programe de Licență',
                                        href: '/facultati/litere/licenta',
                                        children: [
                                            { id: 'ro-en', label: 'Limba și literatura română - engleză', href: '/facultati/litere/licenta/ro-en', },
                                            { id: 'traducere', label: 'Traducere și interpretare', href: '/facultati/litere/licenta/traducere' },
                                        ],
                                    },
                                    {
                                        id: 'master-litere',
                                        label: 'Programe de Master',
                                        href: '/facultati/litere/master',
                                    },
                                ],
                            },
                            { id: 'traducere', label: 'Traducere și interpretare', href: '/facultati/litere/licenta/traducere' },
                        ],
                    },
                    {
                        id: 'master-litere',
                        label: 'Programe de Master',
                        href: '/facultati/litere/master',
                    },
                ],
            },
            {
                id: 'reale',
                label: 'Facultatea de Științe Reale',
                href: '/facultati/reale',
                description: 'Matematică, informatică și inginerie.',
                children: [
                    {
                        id: 'informatica',
                        label: 'Informatică',
                        href: '/facultati/reale/informatica',
                    },
                    {
                        id: 'matematica',
                        label: 'Matematică Aplicată',
                        href: '/facultati/reale/matematica',
                    },
                ],
            },
            {
                id: 'drept',
                label: 'Facultatea de Drept',
                href: '/facultati/drept',
            },
            {
                id: 'drept',
                label: 'Facultatea de Drept',
                href: '/facultati/drept',
            },
            {
                id: 'drept',
                label: 'Facultatea de Drept',
                href: '/facultati/drept',
            },
            {
                id: 'drept',
                label: 'Facultatea de Drept',
                href: '/facultati/drept',
            },
            {
                id: 'drept',
                label: 'Facultatea de Drept',
                href: '/facultati/drept',
            },
            {
                id: 'drept',
                label: 'Facultatea de Drept',
                href: '/facultati/drept',
            },
            {
                id: 'drept',
                label: 'Facultatea de Drept',
                href: '/facultati/drept',
            },
        ],
    },
    {
        id: 'admitere',
        label: 'Admitere',
        href: '/admitere',
        children: [
            { id: 'acte', label: 'Acte necesare', href: '/admitere/acte' },
            { id: 'taxe', label: 'Taxe de studii', href: '/admitere/taxe' },
        ],
    },
    {
        id: 'contacte1',
        label: 'Contacte',
        href: '/contacts',
    },  
];