import { CityData, RecyclingItem, ServiceAlert, MissedCollectionReport, AppReview } from '../types';

export const INITIAL_CITIES: CityData[] = [
  {
    id: 'angra-dos-reis',
    name: 'Angra dos Reis',
    state: 'RJ',
    country: 'Brasil',
    countryCode: 'BR',
    coordinates: { lat: -23.0067, lng: -44.3181 },
    officialProviderName: 'Subsecretaria de Serviços Públicos / Prefeitura de Angra dos Reis',
    officialHelpline: '(24) 3377-8300 / 0800 024 1560',
    officialPortalUrl: 'https://www.angra.rj.gov.br',
    neighborhoods: [
      {
        id: 'angra-banqueta',
        name: 'Banqueta (Cunhambebe)',
        cityId: 'angra-dos-reis',
        verificationStatus: 'official_verified',
        officialHelpline: '(24) 3377-8300 / Regional: (24) 3365-2747',
        officialPortalUrl: 'https://www.angra.rj.gov.br',
        lastAuditDate: '2026-10-10',
        knownStreets: [
          'Estrada da Banqueta',
          'Rua do Túnel',
          'Rua da Pedreira',
          'Rua Nova',
          'Rua dos Coqueiros',
          'Rua São José',
          'Rua das Flores',
          'Travessa da Banqueta'
        ],
        schedules: [
          {
            id: 'angra-banq-common',
            wasteType: 'common',
            daysOfWeek: [2, 4, 6], // Terça-feira, Quinta-feira e Sábado (Escala Oficial da Banqueta)
            shift: 'night',
            timeWindow: 'A partir das 19:00 (Noturno)',
            frequencyDescription: 'Terça, Quinta e Sábado (Noturno Oficial)',
            sourceName: 'Serviço Público / Prefeitura de Angra dos Reis',
            sourceUrl: 'https://www.angra.rj.gov.br',
            lastUpdated: '2026-11-01',
            notes: 'Atenção: Segunda-feira NÃO tem dia do lixo. Coleta oficial às Terças, Quintas e Sábados a partir das 19:00. Colocar lixo ensacado a partir das 18:30.',
          },
          {
            id: 'angra-banq-recyclable',
            wasteType: 'recyclable',
            daysOfWeek: [2, 4], // Ter, Qui
            shift: 'morning',
            timeWindow: '08:00 às 13:00 (Coleta Seletiva Porta a Porta)',
            frequencyDescription: 'Terça e Quinta (Coleta Seletiva)',
            sourceName: 'Secretaria de Meio Ambiente de Angra dos Reis',
            sourceUrl: 'https://www.angra.rj.gov.br',
            lastUpdated: '2026-10-10',
            notes: 'Separe plásticos, papel, papelão, garrafas PET e latas secas e limpas.',
          },
          {
            id: 'angra-banq-bulky',
            wasteType: 'bulky',
            daysOfWeek: [6], // Sábado
            shift: 'morning',
            timeWindow: '08:00 às 12:00 (Operação Cata-Treco)',
            frequencyDescription: 'Sábados (Sob Agendamento na Regional)',
            sourceName: 'Regional Cunhambebe / Angra dos Reis',
            sourceUrl: 'https://www.angra.rj.gov.br',
            lastUpdated: '2026-10-10',
            notes: 'Móveis velhos, colchões e podas de galhos. Agendamento prévio gratuito pelo telefone (24) 3365-2747.',
          },
        ],
      },
      {
        id: 'angra-japuiba',
        name: 'Japuíba',
        cityId: 'angra-dos-reis',
        verificationStatus: 'official_verified',
        officialHelpline: '(24) 3377-8300',
        officialPortalUrl: 'https://www.angra.rj.gov.br',
        lastAuditDate: '2026-10-10',
        knownStreets: [
          'Avenida Francisco Magalhães de Castro',
          'Rua Itaperuna',
          'Rua Nova Iguaçu',
          'Rua Mangaratiba',
          'Rua Volta Redonda'
        ],
        schedules: [
          {
            id: 'angra-jap-common',
            wasteType: 'common',
            daysOfWeek: [2, 4, 6], // Ter, Qui, Sab
            shift: 'morning',
            timeWindow: '07:00 às 12:00 (Manhã)',
            frequencyDescription: 'Terça, Quinta e Sábado (Manhã)',
            sourceName: 'Subsecretaria de Serviços Públicos',
            lastUpdated: '2026-10-10',
          },
          {
            id: 'angra-jap-recyclable',
            wasteType: 'recyclable',
            daysOfWeek: [3],
            shift: 'morning',
            timeWindow: '08:00 às 12:00',
            frequencyDescription: 'Quarta-feira (Coleta Seletiva)',
            sourceName: 'Coleta Seletiva Angra dos Reis',
            lastUpdated: '2026-10-10',
          },
        ],
      },
      {
        id: 'angra-centro',
        name: 'Centro',
        cityId: 'angra-dos-reis',
        verificationStatus: 'official_verified',
        officialHelpline: '(24) 3377-8300',
        officialPortalUrl: 'https://www.angra.rj.gov.br',
        lastAuditDate: '2026-10-10',
        knownStreets: [
          'Praça General Osório',
          'Rua do Comércio',
          'Rua Coronel Carvalho',
          'Avenida Júlio Maria',
          'Rua Raul Pompeia',
          'Rua da Conceição',
          'Praça Guarda Marinha Greenhalgh',
          'Rua Doutor Moacir de Paula Lobo'
        ],
        schedules: [
          {
            id: 'angra-cen-common',
            wasteType: 'common',
            daysOfWeek: [1, 2, 3, 4, 5, 6], // Diário Seg a Sáb
            shift: 'night',
            timeWindow: 'A partir das 19:30 (Noturno Diário)',
            frequencyDescription: 'Segunda a Sábado (Noturno Diário)',
            sourceName: 'Limpeza Urbana / Prefeitura de Angra dos Reis',
            sourceUrl: 'https://www.angra.rj.gov.br',
            lastUpdated: '2026-10-10',
            notes: 'Coloque o lixo devidamente ensacado nas lixeiras após as 19h00.',
          },
          {
            id: 'angra-cen-recyclable',
            wasteType: 'recyclable',
            daysOfWeek: [1, 4], // Seg e Qui
            shift: 'afternoon',
            timeWindow: '14:00 às 18:00 (Coleta Seletiva)',
            frequencyDescription: 'Segunda e Quinta (Tarde)',
            sourceName: 'Secretaria de Meio Ambiente de Angra dos Reis',
            sourceUrl: 'https://www.angra.rj.gov.br',
            lastUpdated: '2026-10-10',
            notes: 'Papéis, plásticos secos, papelão e latinhas de alumínio.',
          },
          {
            id: 'angra-cen-bulky',
            wasteType: 'bulky',
            daysOfWeek: [6], // Sábado
            shift: 'morning',
            timeWindow: '08:00 às 12:00',
            frequencyDescription: 'Sábado (Operação Cata-Treco)',
            sourceName: 'Subsecretaria de Serviços Públicos',
            sourceUrl: 'https://www.angra.rj.gov.br',
            lastUpdated: '2026-10-10',
          },
        ],
      },
      {
        id: 'angra-praia-anil',
        name: 'Praia do Anil',
        cityId: 'angra-dos-reis',
        verificationStatus: 'official_verified',
        officialHelpline: '(24) 3377-8300',
        officialPortalUrl: 'https://www.angra.rj.gov.br',
        lastAuditDate: '2026-10-10',
        knownStreets: ['Avenida Ayrton Senna', 'Rua das Palmeiras', 'Rua Manoel do Rosário'],
        schedules: [
          {
            id: 'angra-anil-common',
            wasteType: 'common',
            daysOfWeek: [1, 2, 3, 4, 5, 6],
            shift: 'night',
            timeWindow: 'A partir das 19:00',
            frequencyDescription: 'Segunda a Sábado (Noturno Diário)',
            sourceName: 'Prefeitura de Angra dos Reis',
            lastUpdated: '2026-10-10',
          },
          {
            id: 'angra-anil-recyclable',
            wasteType: 'recyclable',
            daysOfWeek: [1, 4],
            shift: 'afternoon',
            timeWindow: '14:00 às 17:00',
            frequencyDescription: 'Segunda e Quinta (Tarde)',
            sourceName: 'Coleta Seletiva Angra dos Reis',
            lastUpdated: '2026-10-10',
          },
        ],
      },
      {
        id: 'angra-balneario',
        name: 'Balneário',
        cityId: 'angra-dos-reis',
        verificationStatus: 'official_verified',
        officialHelpline: '(24) 3377-8300',
        officialPortalUrl: 'https://www.angra.rj.gov.br',
        lastAuditDate: '2026-10-10',
        knownStreets: ['Avenida José Elias Rabha', 'Rua das Flores', 'Rua São Sebastião'],
        schedules: [
          {
            id: 'angra-bal-common',
            wasteType: 'common',
            daysOfWeek: [1, 3, 5],
            shift: 'night',
            timeWindow: 'A partir das 19:00',
            frequencyDescription: 'Segunda, Quarta e Sexta (Noturno Habitual)',
            sourceName: 'Prefeitura de Angra dos Reis',
            lastUpdated: '2026-10-10',
          },
          {
            id: 'angra-bal-recyclable',
            wasteType: 'recyclable',
            daysOfWeek: [2, 4],
            shift: 'morning',
            timeWindow: '08:00 às 12:00',
            frequencyDescription: 'Terça e Quinta (Coleta Seletiva)',
            sourceName: 'Coleta Seletiva Angra dos Reis',
            lastUpdated: '2026-10-10',
          },
        ],
      },
      {
        id: 'angra-palmeiras',
        name: 'Parque das Palmeiras',
        cityId: 'angra-dos-reis',
        verificationStatus: 'official_verified',
        officialHelpline: '(24) 3377-8300',
        officialPortalUrl: 'https://www.angra.rj.gov.br',
        lastAuditDate: '2026-10-10',
        knownStreets: ['Rua das Palmeiras', 'Rua Beira Mar', 'Rua Almirante Tamandaré'],
        schedules: [
          {
            id: 'angra-palm-common',
            wasteType: 'common',
            daysOfWeek: [1, 3, 5],
            shift: 'night',
            timeWindow: 'A partir das 19:00',
            frequencyDescription: 'Segunda, Quarta e Sexta (Noturno)',
            sourceName: 'Prefeitura de Angra dos Reis',
            lastUpdated: '2026-10-10',
          },
          {
            id: 'angra-palm-recyclable',
            wasteType: 'recyclable',
            daysOfWeek: [2, 4],
            shift: 'morning',
            timeWindow: '08:00 às 12:00',
            frequencyDescription: 'Terça e Quinta (Coleta Seletiva)',
            sourceName: 'Coleta Seletiva Angra dos Reis',
            lastUpdated: '2026-10-10',
          },
        ],
      },
      {
        id: 'angra-jacuecanga',
        name: 'Jacuecanga',
        cityId: 'angra-dos-reis',
        verificationStatus: 'official_verified',
        officialHelpline: '(24) 3377-8300',
        officialPortalUrl: 'https://www.angra.rj.gov.br',
        lastAuditDate: '2026-10-10',
        knownStreets: ['Avenida dos Trabalhadores', 'Rua Fortaleza', 'Avenida Central do BNH', 'Rua São Paulo'],
        schedules: [
          {
            id: 'angra-jac-common',
            wasteType: 'common',
            daysOfWeek: [1, 3, 5],
            shift: 'night',
            timeWindow: 'A partir das 19:00',
            frequencyDescription: 'Segunda, Quarta e Sexta (Noturno Habitual)',
            sourceName: 'Serviços Públicos Angra',
            lastUpdated: '2026-10-10',
          },
          {
            id: 'angra-jac-recyclable',
            wasteType: 'recyclable',
            daysOfWeek: [5],
            shift: 'morning',
            timeWindow: '08:00 às 12:00',
            frequencyDescription: 'Sexta-feira (Manhã)',
            sourceName: 'Coleta Seletiva Angra',
            lastUpdated: '2026-10-10',
          },
        ],
      },
      {
        id: 'angra-monsuaba',
        name: 'Monsuaba',
        cityId: 'angra-dos-reis',
        verificationStatus: 'official_verified',
        officialHelpline: '(24) 3377-8300',
        officialPortalUrl: 'https://www.angra.rj.gov.br',
        lastAuditDate: '2026-10-10',
        knownStreets: ['Rua Manoel de Souza', 'Rua da Praia', 'Rua Principal'],
        schedules: [
          {
            id: 'angra-mon-common',
            wasteType: 'common',
            daysOfWeek: [2, 4, 6],
            shift: 'morning',
            timeWindow: '07:30 às 12:00',
            frequencyDescription: 'Terça, Quinta e Sábado (Manhã)',
            sourceName: 'Prefeitura de Angra dos Reis',
            lastUpdated: '2026-10-10',
          },
          {
            id: 'angra-mon-recyclable',
            wasteType: 'recyclable',
            daysOfWeek: [3],
            shift: 'morning',
            timeWindow: '08:00 às 12:00',
            frequencyDescription: 'Quarta-feira (Coleta Seletiva)',
            sourceName: 'Coleta Seletiva Angra',
            lastUpdated: '2026-10-10',
          },
        ],
      },
      {
        id: 'angra-belem',
        name: 'Belém / Nova Angra',
        cityId: 'angra-dos-reis',
        verificationStatus: 'official_verified',
        officialHelpline: '(24) 3377-8300',
        officialPortalUrl: 'https://www.angra.rj.gov.br',
        lastAuditDate: '2026-10-10',
        knownStreets: ['Avenida São José', 'Rua Bom Jesus', 'Rua das Palmeiras'],
        schedules: [
          {
            id: 'angra-bel-common',
            wasteType: 'common',
            daysOfWeek: [2, 4, 6],
            shift: 'night',
            timeWindow: 'A partir das 19:00',
            frequencyDescription: 'Terça, Quinta e Sábado (Noturno)',
            sourceName: 'Serviço Público Angra dos Reis',
            lastUpdated: '2026-10-10',
          },
        ],
      },
      {
        id: 'angra-frade',
        name: 'Frade',
        cityId: 'angra-dos-reis',
        verificationStatus: 'official_verified',
        officialHelpline: '(24) 3377-8300',
        officialPortalUrl: 'https://www.angra.rj.gov.br',
        lastAuditDate: '2026-10-10',
        knownStreets: ['Rua Beira Rio', 'Avenida Boa Esperança', 'Estrada do Frade'],
        schedules: [
          {
            id: 'angra-fra-common',
            wasteType: 'common',
            daysOfWeek: [1, 3, 5],
            shift: 'morning',
            timeWindow: '07:30 às 12:00',
            frequencyDescription: 'Segunda, Quarta e Sexta (Manhã)',
            sourceName: 'Prefeitura de Angra dos Reis',
            lastUpdated: '2026-10-10',
          },
          {
            id: 'angra-fra-recyclable',
            wasteType: 'recyclable',
            daysOfWeek: [2],
            shift: 'morning',
            timeWindow: '08:00 às 12:00',
            frequencyDescription: 'Terça-feira (Coleta Seletiva)',
            sourceName: 'Coleta Seletiva Angra',
            lastUpdated: '2026-10-10',
          },
        ],
      },
      {
        id: 'angra-mambucaba',
        name: 'Parque Mambucaba (Perequê)',
        cityId: 'angra-dos-reis',
        verificationStatus: 'official_verified',
        officialHelpline: '(24) 3377-8300',
        officialPortalUrl: 'https://www.angra.rj.gov.br',
        lastAuditDate: '2026-10-10',
        knownStreets: ['Avenida Francisco Roberto de Almeida', 'Rua das Flores', 'Rua Mario das Dores'],
        schedules: [
          {
            id: 'angra-mam-common',
            wasteType: 'common',
            daysOfWeek: [2, 4, 6],
            shift: 'morning',
            timeWindow: '07:30 às 12:00',
            frequencyDescription: 'Terça, Quinta e Sábado (Manhã)',
            sourceName: 'Prefeitura de Angra dos Reis',
            lastUpdated: '2026-10-10',
          },
        ],
      },
      {
        id: 'angra-bracui',
        name: 'Bracuí',
        cityId: 'angra-dos-reis',
        verificationStatus: 'official_verified',
        officialHelpline: '(24) 3377-8300',
        officialPortalUrl: 'https://www.angra.rj.gov.br',
        lastAuditDate: '2026-10-10',
        knownStreets: ['Estrada do Bracuí', 'Rua da Praia', 'Estrada Santa Rita'],
        schedules: [
          {
            id: 'angra-bra-common',
            wasteType: 'common',
            daysOfWeek: [1, 3, 5],
            shift: 'morning',
            timeWindow: '07:30 às 12:00',
            frequencyDescription: 'Segunda, Quarta e Sexta (Manhã)',
            sourceName: 'Prefeitura de Angra dos Reis',
            lastUpdated: '2026-10-10',
          },
        ],
      },
      {
        id: 'angra-camorim',
        name: 'Camorim Grande',
        cityId: 'angra-dos-reis',
        verificationStatus: 'official_verified',
        officialHelpline: '(24) 3377-8300',
        officialPortalUrl: 'https://www.angra.rj.gov.br',
        lastAuditDate: '2026-10-10',
        knownStreets: ['Estrada do Camorim', 'Rua Principal', 'Rua da Praia'],
        schedules: [
          {
            id: 'angra-cam-common',
            wasteType: 'common',
            daysOfWeek: [1, 3, 5],
            shift: 'morning',
            timeWindow: '08:00 às 12:00',
            frequencyDescription: 'Segunda, Quarta e Sexta (Manhã)',
            sourceName: 'Prefeitura de Angra dos Reis',
            lastUpdated: '2026-10-10',
          },
        ],
      },
      {
        id: 'angra-marinas',
        name: 'Marinas',
        cityId: 'angra-dos-reis',
        verificationStatus: 'official_verified',
        officialHelpline: '(24) 3377-8300',
        officialPortalUrl: 'https://www.angra.rj.gov.br',
        lastAuditDate: '2026-10-10',
        knownStreets: ['Estrada das Marinas', 'Rua das Gaivotas', 'Rua dos Veleiros'],
        schedules: [
          {
            id: 'angra-mar-common',
            wasteType: 'common',
            daysOfWeek: [1, 3, 5],
            shift: 'night',
            timeWindow: 'A partir das 19:00',
            frequencyDescription: 'Segunda, Quarta e Sexta (Noturno)',
            sourceName: 'Prefeitura de Angra dos Reis',
            lastUpdated: '2026-10-10',
          },
        ],
      },
      {
        id: 'angra-bonfim',
        name: 'Vila Velha / Bonfim',
        cityId: 'angra-dos-reis',
        verificationStatus: 'official_verified',
        officialHelpline: '(24) 3377-8300',
        officialPortalUrl: 'https://www.angra.rj.gov.br',
        lastAuditDate: '2026-10-10',
        knownStreets: ['Estrada do Contorno', 'Praia do Bonfim', 'Praia Grande'],
        schedules: [
          {
            id: 'angra-bon-common',
            wasteType: 'common',
            daysOfWeek: [2, 4, 6],
            shift: 'morning',
            timeWindow: '07:30 às 12:00',
            frequencyDescription: 'Terça, Quinta e Sábado (Manhã)',
            sourceName: 'Prefeitura de Angra dos Reis',
            lastUpdated: '2026-10-10',
          },
        ],
      },
    ],
  },
  {
    id: 'sao-paulo',
    name: 'São Paulo',
    state: 'SP',
    country: 'Brasil',
    countryCode: 'BR',
    coordinates: { lat: -23.5505, lng: -46.6333 },
    officialProviderName: 'Loga & EcoUrbis / Prefeitura de São Paulo',
    officialHelpline: '156 (SP156)',
    officialPortalUrl: 'https://sp156.prefeitura.sp.gov.br',
    neighborhoods: [
      {
        id: 'pinheiros',
        name: 'Pinheiros',
        cityId: 'sao-paulo',
        verificationStatus: 'official_verified',
        officialHelpline: '156',
        officialPortalUrl: 'https://sp156.prefeitura.sp.gov.br',
        lastAuditDate: '2026-09-15',
        knownStreets: [
          'Rua dos Pinheiros',
          'Rua Fradique Coutinho',
          'Rua Teodoro Sampaio',
          'Rua Artur de Azevedo',
          'Rua Mourato Coelho',
          'Rua Oscar Freire'
        ],
        schedules: [
          {
            id: 'sp-pin-common',
            wasteType: 'common',
            daysOfWeek: [1, 3, 5], // Seg, Qua, Sex
            shift: 'night',
            timeWindow: 'A partir das 19:00',
            frequencyDescription: 'Segunda, Quarta e Sexta (Noturno)',
            sourceName: 'Loga S/A - Concessionária Noroeste',
            sourceUrl: 'https://loga.com.br',
            lastUpdated: '2026-08-01',
            notes: 'Colocar o lixo até 2 horas antes do horário de passagem, devidamente ensacado.',
          },
          {
            id: 'sp-pin-recyclable',
            wasteType: 'recyclable',
            daysOfWeek: [2, 4], // Ter, Qui
            shift: 'morning',
            timeWindow: '08:00 às 13:00',
            frequencyDescription: 'Terça e Quinta (Manhã)',
            sourceName: 'Coleta Seletiva Oficial PMSP / Loga',
            sourceUrl: 'https://loga.com.br',
            lastUpdated: '2026-08-01',
            notes: 'Apenas materiais recicláveis secos. Não misturar com lixo comum ou restos de alimentos.',
          },
          {
            id: 'sp-pin-bulky',
            wasteType: 'bulky',
            daysOfWeek: [6], // Sábado
            shift: 'morning',
            timeWindow: '07:00 às 11:00 (Operação Cata-Bagulho)',
            frequencyDescription: 'Último sábado do mês',
            sourceName: 'Subprefeitura de Pinheiros',
            sourceUrl: 'https://prefeitura.sp.gov.br/subprefeituras',
            lastUpdated: '2026-07-20',
            notes: 'Descarte de móveis velhos e colchões. Não depositar entulho de grandes reformas.',
          },
        ],
      },
      {
        id: 'moema',
        name: 'Moema',
        cityId: 'sao-paulo',
        verificationStatus: 'official_verified',
        officialHelpline: '156',
        officialPortalUrl: 'https://sp156.prefeitura.sp.gov.br',
        lastAuditDate: '2026-09-12',
        knownStreets: [
          'Alameda dos Maracatins',
          'Alameda dos Nhambiquaras',
          'Avenida Rouxinol',
          'Avenida Moema',
          'Alameda dos Arapanés'
        ],
        schedules: [
          {
            id: 'sp-moe-common',
            wasteType: 'common',
            daysOfWeek: [2, 4, 6], // Ter, Qui, Sab
            shift: 'night',
            timeWindow: 'A partir das 19:30',
            frequencyDescription: 'Terça, Quinta e Sábado (Noturno)',
            sourceName: 'EcoUrbis Ambiental S/A',
            sourceUrl: 'https://ecourbis.com.br',
            lastUpdated: '2026-08-10',
            notes: 'Acondicionar em sacos plásticos resistentes bem amarrados.',
          },
          {
            id: 'sp-moe-recyclable',
            wasteType: 'recyclable',
            daysOfWeek: [3], // Quarta
            shift: 'afternoon',
            timeWindow: '13:00 às 18:00',
            frequencyDescription: 'Quarta-feira (Tarde)',
            sourceName: 'EcoUrbis Ambiental S/A',
            sourceUrl: 'https://ecourbis.com.br',
            lastUpdated: '2026-08-10',
            notes: 'Embalagens plásticas, papéis, papelão e latas higienizadas.',
          },
        ],
      },
      {
        id: 'jardins',
        name: 'Jardins (Cerqueira César)',
        cityId: 'sao-paulo',
        verificationStatus: 'official_verified',
        officialHelpline: '156',
        officialPortalUrl: 'https://sp156.prefeitura.sp.gov.br',
        lastAuditDate: '2026-09-10',
        knownStreets: [
          'Rua Augusta',
          'Rua Bela Cintra',
          'Rua Haddock Lobo',
          'Alameda Santos',
          'Alameda Lorena'
        ],
        schedules: [
          {
            id: 'sp-jar-common',
            wasteType: 'common',
            daysOfWeek: [1, 3, 5],
            shift: 'night',
            timeWindow: 'A partir das 20:00',
            frequencyDescription: 'Segunda, Quarta e Sexta (Noturno)',
            sourceName: 'Loga S/A',
            sourceUrl: 'https://loga.com.br',
            lastUpdated: '2026-08-01',
          },
          {
            id: 'sp-jar-recyclable',
            wasteType: 'recyclable',
            daysOfWeek: [2, 5],
            shift: 'morning',
            timeWindow: '08:00 às 12:00',
            frequencyDescription: 'Terça e Sexta (Manhã)',
            sourceName: 'Loga S/A Coleta Seletiva',
            sourceUrl: 'https://loga.com.br',
            lastUpdated: '2026-08-01',
          },
        ],
      },
      {
        id: 'vila-mariana',
        name: 'Vila Mariana',
        cityId: 'sao-paulo',
        verificationStatus: 'official_verified',
        officialHelpline: '156',
        officialPortalUrl: 'https://sp156.prefeitura.sp.gov.br',
        lastAuditDate: '2026-09-08',
        knownStreets: [
          'Rua Domingos de Morais',
          'Rua Vergueiro',
          'Rua Sena Madureira',
          'Rua França Pinto'
        ],
        schedules: [
          {
            id: 'sp-vm-common',
            wasteType: 'common',
            daysOfWeek: [1, 3, 5],
            shift: 'night',
            timeWindow: 'A partir das 19:00',
            frequencyDescription: 'Segunda, Quarta e Sexta (Noturno)',
            sourceName: 'EcoUrbis Ambiental S/A',
            sourceUrl: 'https://ecourbis.com.br',
            lastUpdated: '2026-08-01',
          },
          {
            id: 'sp-vm-recyclable',
            wasteType: 'recyclable',
            daysOfWeek: [4],
            shift: 'morning',
            timeWindow: '08:30 às 13:00',
            frequencyDescription: 'Quinta-feira (Manhã)',
            sourceName: 'EcoUrbis Coleta Seletiva',
            sourceUrl: 'https://ecourbis.com.br',
            lastUpdated: '2026-08-01',
          },
        ],
      },
    ],
  },
  {
    id: 'curitiba',
    name: 'Curitiba',
    state: 'PR',
    country: 'Brasil',
    countryCode: 'BR',
    coordinates: { lat: -25.4284, lng: -49.2733 },
    officialProviderName: 'Secretaria Municipal do Meio Ambiente (SMMA Curitiba)',
    officialHelpline: '156 (Central Curitiba 156)',
    officialPortalUrl: 'https://www.curitiba.pr.gov.br',
    neighborhoods: [
      {
        id: 'cur-batel',
        name: 'Batel',
        cityId: 'curitiba',
        verificationStatus: 'official_verified',
        officialHelpline: '156',
        officialPortalUrl: 'https://www.curitiba.pr.gov.br',
        lastAuditDate: '2026-09-20',
        knownStreets: ['Avenida do Batel', 'Rua Bispo Dom José', 'Rua Coronel Dulcídio', 'Rua Gutemberg'],
        schedules: [
          {
            id: 'cur-bat-common',
            wasteType: 'common',
            daysOfWeek: [1, 3, 5],
            shift: 'night',
            timeWindow: 'A partir das 20:00',
            frequencyDescription: 'Segunda, Quarta e Sexta (Noturno)',
            sourceName: 'SMMA - Limpeza Pública Curitiba',
            sourceUrl: 'https://curitiba.pr.gov.br/servicos/coleta-de-lixo',
            lastUpdated: '2026-08-15',
          },
          {
            id: 'cur-bat-recyclable',
            wasteType: 'recyclable',
            daysOfWeek: [2, 4], // Ter e Qui
            shift: 'morning',
            timeWindow: '08:00 às 12:00 (Lixo Que Não É Lixo)',
            frequencyDescription: 'Terça e Quinta (Programa Lixo Que Não É Lixo)',
            sourceName: 'SMMA - Programa Lixo Que Não É Lixo',
            sourceUrl: 'https://curitiba.pr.gov.br',
            lastUpdated: '2026-08-15',
            notes: 'Coleta de recicláveis secos de porta em porta.',
          },
          {
            id: 'cur-bat-rubble',
            wasteType: 'rubble',
            daysOfWeek: [3], // Quarta
            shift: 'morning',
            timeWindow: 'Agendamento prévio via 156',
            frequencyDescription: 'Sob demanda quinzenal',
            sourceName: 'Central 156 Curitiba',
            lastUpdated: '2026-07-01',
          },
        ],
      },
      {
        id: 'cur-centro',
        name: 'Centro',
        cityId: 'curitiba',
        verificationStatus: 'official_verified',
        officialHelpline: '156',
        officialPortalUrl: 'https://www.curitiba.pr.gov.br',
        lastAuditDate: '2026-09-18',
        knownStreets: ['Rua XV de Novembro', 'Praça Tiradentes', 'Rua Marechal Deodoro', 'Rua Cândido Lopes'],
        schedules: [
          {
            id: 'cur-cen-common',
            wasteType: 'common',
            daysOfWeek: [1, 2, 3, 4, 5, 6], // Diário exceto domingo
            shift: 'night',
            timeWindow: 'A partir das 21:00',
            frequencyDescription: 'Segunda a Sábado (Noturno Diário)',
            sourceName: 'SMMA Curitiba',
            sourceUrl: 'https://curitiba.pr.gov.br',
            lastUpdated: '2026-08-15',
          },
          {
            id: 'cur-cen-recyclable',
            wasteType: 'recyclable',
            daysOfWeek: [1, 3, 5],
            shift: 'afternoon',
            timeWindow: '14:00 às 18:00',
            frequencyDescription: 'Segunda, Quarta e Sexta',
            sourceName: 'Lixo Que Não É Lixo',
            sourceUrl: 'https://curitiba.pr.gov.br',
            lastUpdated: '2026-08-15',
          },
        ],
      },
    ],
  },
  {
    id: 'rio-de-janeiro',
    name: 'Rio de Janeiro',
    state: 'RJ',
    country: 'Brasil',
    countryCode: 'BR',
    coordinates: { lat: -22.9068, lng: -43.1729 },
    officialProviderName: 'Comlurb — Companhia Municipal de Limpeza Urbana',
    officialHelpline: '1746 (Central Carioca)',
    officialPortalUrl: 'https://comlurb.prefeitura.rio',
    neighborhoods: [
      {
        id: 'copacabana',
        name: 'Copacabana',
        cityId: 'rio-de-janeiro',
        verificationStatus: 'official_verified',
        officialHelpline: '1746',
        officialPortalUrl: 'https://comlurb.prefeitura.rio',
        lastAuditDate: '2026-09-10',
        knownStreets: ['Avenida Atlântica', 'Rua Barata Ribeiro', 'Avenida Nossa Senhora de Copacabana', 'Rua Figueiredo de Magalhães'],
        schedules: [
          {
            id: 'rio-cop-common',
            wasteType: 'common',
            daysOfWeek: [1, 2, 3, 4, 5, 6],
            shift: 'night',
            timeWindow: 'A partir das 21:00',
            frequencyDescription: 'Segunda a Sábado (Noturno)',
            sourceName: 'Comlurb - Diretoria Técnica',
            sourceUrl: 'https://comlurb.prefeitura.rio',
            lastUpdated: '2026-08-01',
          },
          {
            id: 'rio-cop-recyclable',
            wasteType: 'recyclable',
            daysOfWeek: [3], // Quarta
            shift: 'morning',
            timeWindow: '08:00 às 13:00',
            frequencyDescription: 'Quarta-feira (Coleta Seletiva)',
            sourceName: 'Comlurb Seletiva',
            sourceUrl: 'https://comlurb.prefeitura.rio',
            lastUpdated: '2026-08-01',
          },
        ],
      },
      {
        id: 'botafogo',
        name: 'Botafogo',
        cityId: 'rio-de-janeiro',
        verificationStatus: 'official_verified',
        officialHelpline: '1746',
        officialPortalUrl: 'https://comlurb.prefeitura.rio',
        lastAuditDate: '2026-09-05',
        knownStreets: ['Rua Voluntários da Pátria', 'Rua São Clemente', 'Rua Nelson Mandela', 'Praia de Botafogo'],
        schedules: [
          {
            id: 'rio-bot-common',
            wasteType: 'common',
            daysOfWeek: [2, 4, 6],
            shift: 'night',
            timeWindow: 'A partir das 20:00',
            frequencyDescription: 'Terça, Quinta e Sábado (Noturno)',
            sourceName: 'Comlurb',
            sourceUrl: 'https://comlurb.prefeitura.rio',
            lastUpdated: '2026-08-01',
          },
          {
            id: 'rio-bot-recyclable',
            wasteType: 'recyclable',
            daysOfWeek: [5], // Sexta
            shift: 'morning',
            timeWindow: '08:00 às 12:00',
            frequencyDescription: 'Sexta-feira (Manhã)',
            sourceName: 'Comlurb Seletiva',
            sourceUrl: 'https://comlurb.prefeitura.rio',
            lastUpdated: '2026-08-01',
          },
        ],
      },
    ],
  },
  {
    id: 'belo-horizonte',
    name: 'Belo Horizonte',
    state: 'MG',
    country: 'Brasil',
    countryCode: 'BR',
    coordinates: { lat: -19.9167, lng: -43.9345 },
    officialProviderName: 'SLU — Superintendência de Limpeza Urbana de BH',
    officialHelpline: '156 (PBH 156)',
    officialPortalUrl: 'https://prefeitura.pbh.gov.br/slu',
    neighborhoods: [
      {
        id: 'bh-savassi',
        name: 'Savassi',
        cityId: 'belo-horizonte',
        verificationStatus: 'official_verified',
        officialHelpline: '156',
        officialPortalUrl: 'https://prefeitura.pbh.gov.br/slu',
        lastAuditDate: '2026-09-12',
        knownStreets: ['Avenida Getúlio Vargas', 'Rua Antônio de Albuquerque', 'Rua Pernambuco', 'Praça Diogo de Vasconcelos'],
        schedules: [
          {
            id: 'bh-sav-common',
            wasteType: 'common',
            daysOfWeek: [1, 3, 5],
            shift: 'night',
            timeWindow: 'A partir das 19:00',
            frequencyDescription: 'Segunda, Quarta e Sexta (Noturno)',
            sourceName: 'SLU Belo Horizonte',
            sourceUrl: 'https://prefeitura.pbh.gov.br',
            lastUpdated: '2026-08-01',
          },
          {
            id: 'bh-sav-recyclable',
            wasteType: 'recyclable',
            daysOfWeek: [2],
            shift: 'morning',
            timeWindow: '08:00 às 13:00 (Coleta Seletiva Porta a Porta)',
            frequencyDescription: 'Terça-feira (Manhã)',
            sourceName: 'Coleta Seletiva PBH',
            sourceUrl: 'https://prefeitura.pbh.gov.br',
            lastUpdated: '2026-08-01',
          },
        ],
      },
    ],
  },
  {
    id: 'salvador',
    name: 'Salvador',
    state: 'BA',
    country: 'Brasil',
    countryCode: 'BR',
    coordinates: { lat: -12.9777, lng: -38.5016 },
    officialProviderName: 'LIMPURB — Empresa de Limpeza Urbana de Salvador',
    officialHelpline: '156 (Fala Salvador)',
    officialPortalUrl: 'https://limpurb.salvador.ba.gov.br',
    neighborhoods: [
      {
        id: 'sal-pituba',
        name: 'Pituba',
        cityId: 'salvador',
        verificationStatus: 'official_verified',
        officialHelpline: '156',
        officialPortalUrl: 'https://limpurb.salvador.ba.gov.br',
        lastAuditDate: '2026-09-15',
        knownStreets: ['Avenida Manoel Dias da Silva', 'Avenida Paulo VI', 'Rua das Rosas'],
        schedules: [
          {
            id: 'sal-pit-common',
            wasteType: 'common',
            daysOfWeek: [1, 3, 5],
            shift: 'night',
            timeWindow: 'A partir das 20:00',
            frequencyDescription: 'Segunda, Quarta e Sexta (Noturno)',
            sourceName: 'LIMPURB Salvador',
            sourceUrl: 'https://limpurb.salvador.ba.gov.br',
            lastUpdated: '2026-08-01',
          },
          {
            id: 'sal-pit-recyclable',
            wasteType: 'recyclable',
            daysOfWeek: [4],
            shift: 'morning',
            timeWindow: '08:00 às 12:00',
            frequencyDescription: 'Quinta-feira (Coleta Seletiva)',
            sourceName: 'LIMPURB Coleta Seletiva',
            sourceUrl: 'https://limpurb.salvador.ba.gov.br',
            lastUpdated: '2026-08-01',
          },
        ],
      },
    ],
  },
  {
    id: 'porto-alegre',
    name: 'Porto Alegre',
    state: 'RS',
    country: 'Brasil',
    countryCode: 'BR',
    coordinates: { lat: -30.0346, lng: -51.2177 },
    officialProviderName: 'DMLU — Departamento Municipal de Limpeza Urbana',
    officialHelpline: '156 (Central do Cidadão POA)',
    officialPortalUrl: 'https://prefeitura.poa.br/dmlu',
    neighborhoods: [
      {
        id: 'poa-moinhos',
        name: 'Moinhos de Vento',
        cityId: 'porto-alegre',
        verificationStatus: 'official_verified',
        officialHelpline: '156',
        officialPortalUrl: 'https://prefeitura.poa.br/dmlu',
        lastAuditDate: '2026-09-18',
        knownStreets: ['Rua Padre Chagas', 'Rua 24 de Outubro', 'Rua Florêncio Ygartua'],
        schedules: [
          {
            id: 'poa-moi-common',
            wasteType: 'common',
            daysOfWeek: [1, 3, 5],
            shift: 'night',
            timeWindow: 'A partir das 19:30',
            frequencyDescription: 'Segunda, Quarta e Sexta (Noturno)',
            sourceName: 'DMLU Porto Alegre',
            sourceUrl: 'https://prefeitura.poa.br/dmlu',
            lastUpdated: '2026-08-01',
          },
          {
            id: 'poa-moi-recyclable',
            wasteType: 'recyclable',
            daysOfWeek: [2, 4],
            shift: 'morning',
            timeWindow: '08:00 às 12:00 (Coleta Seletiva)',
            frequencyDescription: 'Terça e Quinta (Manhã)',
            sourceName: 'DMLU Coleta Seletiva',
            sourceUrl: 'https://prefeitura.poa.br/dmlu',
            lastUpdated: '2026-08-01',
          },
        ],
      },
    ],
  },
];

export const INITIAL_ALERTS: ServiceAlert[] = [
  {
    id: 'alert-angra-banqueta',
    cityId: 'angra-dos-reis',
    wasteType: 'common',
    title: 'Coleta Regular Confirmada em Angra dos Reis',
    message: 'A Subsecretaria de Serviços Públicos confirma a operação regular das rotas nos bairros Banqueta (Cunhambebe), Japuíba e Centro nos dias e turnos programados.',
    type: 'maintenance',
    startDate: '2026-10-10',
    endDate: '2026-10-31',
    officialSource: 'Subsecretaria de Serviços Públicos de Angra dos Reis',
    active: true,
  },
  {
    id: 'alert-sp-holiday',
    cityId: 'sao-paulo',
    wasteType: 'common',
    title: 'Programação mantida no feriado nacional',
    message: 'A concessionária informa que os caminhões de coleta domiciliar e seletiva operarão normalmente na capital durante o próximo feriado.',
    type: 'holiday',
    startDate: '2026-10-10',
    endDate: '2026-10-15',
    officialSource: 'Comunicação Oficial Prefeitura de SP / Loga',
    active: true,
  },
  {
    id: 'alert-cur-weather',
    cityId: 'curitiba',
    wasteType: 'rubble',
    title: 'Agendamento de entulho via 156',
    message: 'Lembre-se: restos de podas de árvores e pequenas reformas devem ser agendados gratuitamente pelo canal 156 antes de serem dispostos na calçada.',
    type: 'maintenance',
    startDate: '2026-10-01',
    endDate: '2026-10-31',
    officialSource: 'Secretaria Municipal do Meio Ambiente de Curitiba',
    active: true,
  },
];

export const INITIAL_REPORTS: MissedCollectionReport[] = [];

export const RECYCLING_ITEMS: RecyclingItem[] = [
  {
    id: 'garrafa-pet',
    name: { 'pt-BR': 'Garrafas PET e Frascos de Plástico', en: 'PET Bottles & Plastic Jugs', es: 'Botellas PET y Envases Plásticos' },
    category: 'recyclable',
    binColor: 'red',
    canRecycle: true,
    instructions: {
      'pt-BR': 'Esvazie totalmente os líquidos, enxágue com pouca água e amasse para reduzir o volume. As tampas também podem ser recicladas.',
      en: 'Empty all liquids, rinse lightly, and crush to save space. Plastic caps can also be recycled.',
      es: 'Vacía todos los líquidos, enjuaga brevemente y aplasta para ahorrar espacio. Las tapas también se reciclan.',
    },
  },
  {
    id: 'caixa-pizza',
    name: { 'pt-BR': 'Caixa de Papelão de Pizza', en: 'Cardboard Pizza Box', es: 'Caja de Cartón de Pizza' },
    category: 'common',
    binColor: 'gray',
    canRecycle: false,
    instructions: {
      'pt-BR': 'A tampa superior limpa (sem gordura) pode ir para o papel reciclável. O fundo engordurado com queijo NÃO é reciclável e deve ir para o lixo comum.',
      en: 'The clean top lid can be recycled with cardboard. The greasy bottom soiled with cheese or oil is NOT recyclable and belongs in general trash.',
      es: 'La tapa limpia sin grasa puede ir al cartón reciclable. La base con grasa o queso NO es reciclable y va a la basura común.',
    },
    alternatives: {
      'pt-BR': 'O fundo de papelão engordurado pode ser picado para compostagem caseira de minhocas, se não tiver excesso de laticínios.',
      en: 'Greasy unbleached cardboard can be shredded for home composting bins.',
      es: 'El cartón sucio sin blanquear puede triturarse para compostaje doméstico.',
    },
  },
  {
    id: 'pilhas-baterias',
    name: { 'pt-BR': 'Pilhas e Baterias Portáteis', en: 'Batteries & Rechargeable Cells', es: 'Pilas y Baterías' },
    category: 'electronic',
    binColor: 'orange',
    canRecycle: false,
    instructions: {
      'pt-BR': 'NUNCA descarte no lixo comum ou reciclável de rua! Contêm metais pesados tóxicos como chumbo, mercúrio e cádmio.',
      en: 'NEVER discard in curbside trash or recycling! They contain toxic heavy metals and pose fire risks.',
      es: '¡NUNCA tirar a la basura común o reciclable! Contienen metales pesados tóxicos y riesgo de incendio.',
    },
    alternatives: {
      'pt-BR': 'Entregue em coletores Papa-Pilhas presentes em farmácias, supermercados, agências bancárias ou ecopontos municipais.',
      en: 'Drop off at authorized battery collection bins located at electronics retailers, supermarkets, or municipal eco-stations.',
      es: 'Llevar a buzones de pilas en supermercados, farmacias o puntos verdes municipales.',
    },
  },
  {
    id: 'oleo-cozinha',
    name: { 'pt-BR': 'Óleo de Cozinha Usado', en: 'Used Cooking Oil', es: 'Aceite de Cocina Usado' },
    category: 'special',
    binColor: 'brown',
    canRecycle: false,
    instructions: {
      'pt-BR': 'JAMAIS despeje na pia ou ralo (1 litro contamina até 25 mil litros de água potável e entope o encanamento).',
      en: 'NEVER pour down the sink drain (1 liter contaminates up to 25,000 liters of water and clogs pipes).',
      es: 'NUNCA arrojar por el fregadero (1 litro contamina 25.000 litros de agua y tapa cañerías).',
    },
    alternatives: {
      'pt-BR': 'Deixe esfriar, filtre restos de comida com um funil e guarde em garrafas PET transparentes. Entregue em ecopontos ou cooperativas para fabricação de sabão e biodiesel.',
      en: 'Let it cool, strain food bits, pour into sealed plastic bottles, and drop off at designated community collection hubs.',
      es: 'Dejar enfriar, colar en una botella PET cerrada y entregar en puntos limpios para conversión en jabón o biodiésel.',
    },
  },
  {
    id: 'latas-aluminio',
    name: { 'pt-BR': 'Latas de Alumínio e Aço (Refrigerante, Conservas)', en: 'Aluminum & Steel Food Cans', es: 'Latas de Aluminio y Conservas' },
    category: 'recyclable',
    binColor: 'yellow',
    canRecycle: true,
    instructions: {
      'pt-BR': '100% reciclável infinitamente! Drene os líquidos, retire sobras de alimentos e amasse levemente. Não é necessário lavar com sabão.',
      en: '100% infinitely recyclable! Empty contents, rinse lightly to remove food residue, and crush. No soap needed.',
      es: '¡100% infinitamente reciclable! Vaciar, enjuagar restos de comida y aplastar ligeramente.',
    },
  },
  {
    id: 'vidro-quebrado',
    name: { 'pt-BR': 'Cacos de Vidro e Garrafas Quebradas', en: 'Broken Glass & Shards', es: 'Vidrio Roto y Fragmentos' },
    category: 'recyclable',
    binColor: 'green',
    canRecycle: true,
    instructions: {
      'pt-BR': 'CUIDADO: Proteja a vida dos garis e catadores! Embale os cacos dentro de garrafas PET cortadas ou caixas de leite/sapato bem fechadas e escreva "VIDRO QUEBRADO" por fora.',
      en: 'SAFETY FIRST: Protect waste collectors! Wrap shards inside a cut plastic bottle or rigid cardboard box and clearly label "BROKEN GLASS".',
      es: 'CUIDADO: Envuelve los trozos dentro de una botella PET cortada o cartón rígido y rotula "VIDRIO ROTO" para no herir a los recolectores.',
    },
  },
  {
    id: 'isopor',
    name: { 'pt-BR': 'Isopor (EPS - Embalagens e Bandejas)', en: 'Styrofoam / EPS Packaging', es: 'Telgopor / Poliestireno Expandido' },
    category: 'recyclable',
    binColor: 'red',
    canRecycle: true,
    instructions: {
      'pt-BR': 'O isopor é plástico 100% reciclável! Limpe restos de carne/sangue das bandejas antes do descarte na coleta seletiva.',
      en: 'Expanded polystyrene is 100% recyclable plastic! Remove any food or blood residues before curbside collection.',
      es: 'El telgopor es plástico 100% reciclable. Limpiar restos orgánicos antes de ponerlo con reciclables.',
    },
  },
  {
    id: 'lampadas-fluorescentes',
    name: { 'pt-BR': 'Lâmpadas Fluorescentes e LED', en: 'Fluorescent Bulbs & LED Tubes', es: 'Lámparas Fluorescentes y Tubos LED' },
    category: 'special',
    binColor: 'orange',
    canRecycle: false,
    instructions: {
      'pt-BR': 'Lâmpadas fluorescentes contêm vapor de mercúrio tóxico. NÃO quebre e NUNCA coloque no lixo comum.',
      en: 'Fluorescent tubes contain toxic mercury vapor. Do NOT break and NEVER discard in standard curbside trash.',
      es: 'Contienen vapor de mercurio tóxico. NO romper y NUNCA tirar en la basura domiciliaria común.',
    },
    alternatives: {
      'pt-BR': 'Devolva na loja de materiais elétricos ou iluminação onde comprou (Logística Reversa obrigatória) ou em ecopontos.',
      en: 'Return to home improvement centers, hardware stores, or municipal hazardous waste drop-off facilities.',
      es: 'Devolver en tiendas de electricidad y ferreterías o puntos limpios de residuos especiales.',
    },
  },
  {
    id: 'residuos-organicos',
    name: { 'pt-BR': 'Restos de Frutas, Legumes e Borra de Café', en: 'Fruit & Vegetable Scraps, Coffee Grounds', es: 'Restos de Fruta, Verduras y Café' },
    category: 'organic',
    binColor: 'brown',
    canRecycle: true,
    instructions: {
      'pt-BR': 'Ideal para compostagem doméstica ou coleta seletiva orgânica municipal. Geram adubo rico para plantas e hortas.',
      en: 'Ideal for home vermicomposting or municipal green bin collection. Creates nutrient-rich organic compost.',
      es: 'Perfecto para compostaje casero o contenedor orgánico. Se convierte en abono natural para huertas y plantas.',
    },
  },
  {
    id: 'remedios-vencidos',
    name: { 'pt-BR': 'Medicamentos Vencidos e Cartelas', en: 'Expired Medicines & Blister Packs', es: 'Medicamentos Vencidos y Blísters' },
    category: 'special',
    binColor: 'orange',
    canRecycle: false,
    instructions: {
      'pt-BR': 'NUNCA jogue remédios no vaso sanitário ou ralo (contamina mananciais de água) nem no lixo comum.',
      en: 'NEVER flush medicines down the toilet or dump in trash (antibiotics and hormones pollute waterways).',
      es: 'NUNCA desechar en el inodoro ni en la basura común para evitar contaminar mantos acuíferos.',
    },
    alternatives: {
      'pt-BR': 'Entregue nas caixas de descarte de medicamentos presentes na maioria das farmácias e drogarias comerciais.',
      en: 'Drop off in prescription drug drop boxes found at major pharmacies and community health centers.',
      es: 'Depositar en los contenedores específicos (Punto SIGRE en farmacias).',
    },
  },
  {
    id: 'sofas-colchoes',
    name: { 'pt-BR': 'Móveis Velhos, Sofás e Colchões', en: 'Old Furniture, Sofas & Mattresses', es: 'Muebles Viejos, Sofás y Colchones' },
    category: 'bulky',
    binColor: 'gray',
    canRecycle: false,
    instructions: {
      'pt-BR': 'Não deixe na calçada fora dos dias oficiais de Cata-Bagulho / Cata-Treco (sujeito a multa por descarte irregular).',
      en: 'Do not abandon on the curb outside scheduled bulky collection dates (subject to municipal fines).',
      es: 'No abandonar en la acera fuera del día coordinado de recolección de voluminosos.',
    },
    alternatives: {
      'pt-BR': 'Consulte o dia da Operação Cata-Bagulho da sua subprefeitura, agende via 156 ou leve até o Ecoponto mais próximo.',
      en: 'Schedule a free curbside bulk pickup via 311 or transport to your local municipal transfer station.',
      es: 'Coordinar retiro con la línea municipal o llevar al Punto Limpio de objetos voluminosos.',
    },
  },
];

// LocalStorage Persistence helpers
const STORAGE_CITIES_KEY = 'lixono_dia_cities_v6';
const STORAGE_ALERTS_KEY = 'lixono_dia_alerts_v6';
const STORAGE_REPORTS_KEY = 'lixono_dia_reports_v7';

export function getStoredCities(): CityData[] {
  try {
    const raw = localStorage.getItem(STORAGE_CITIES_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_CITIES_KEY, JSON.stringify(INITIAL_CITIES));
      return INITIAL_CITIES;
    }
    const parsed: CityData[] = JSON.parse(raw);
    // Merge INITIAL_CITIES with any custom added cities/neighborhoods
    const merged = INITIAL_CITIES.map((initCity) => {
      const storedCity = parsed.find((c) => c.id === initCity.id);
      if (!storedCity) return initCity;
      // Combine neighborhoods
      const neighborhoodMap = new Map();
      initCity.neighborhoods.forEach((n) => neighborhoodMap.set(n.id, n));
      storedCity.neighborhoods.forEach((n) => {
        if (!neighborhoodMap.has(n.id)) {
          neighborhoodMap.set(n.id, n);
        }
      });
      return {
        ...initCity,
        neighborhoods: Array.from(neighborhoodMap.values()),
      };
    });
    // Add any completely new cities created by user
    parsed.forEach((storedCity) => {
      if (!merged.some((c) => c.id === storedCity.id)) {
        merged.push(storedCity);
      }
    });
    return merged;
  } catch {
    return INITIAL_CITIES;
  }
}

export function saveStoredCities(cities: CityData[]): void {
  try {
    localStorage.setItem(STORAGE_CITIES_KEY, JSON.stringify(cities));
  } catch (e) {
    console.error('Error saving cities to storage', e);
  }
}

export function getStoredAlerts(): ServiceAlert[] {
  try {
    const raw = localStorage.getItem(STORAGE_ALERTS_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_ALERTS_KEY, JSON.stringify(INITIAL_ALERTS));
      return INITIAL_ALERTS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_ALERTS;
  }
}

export function saveStoredAlerts(alerts: ServiceAlert[]): void {
  try {
    localStorage.setItem(STORAGE_ALERTS_KEY, JSON.stringify(alerts));
  } catch (e) {
    console.error('Error saving alerts', e);
  }
}

export function getStoredReports(): MissedCollectionReport[] {
  try {
    const raw = localStorage.getItem(STORAGE_REPORTS_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_REPORTS_KEY, JSON.stringify(INITIAL_REPORTS));
      return INITIAL_REPORTS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_REPORTS;
  }
}

export function saveStoredReports(reports: MissedCollectionReport[]): void {
  try {
    localStorage.setItem(STORAGE_REPORTS_KEY, JSON.stringify(reports));
  } catch (e) {
    console.error('Error saving reports', e);
  }
}

const STORAGE_REVIEWS_KEY = 'lixono_dia_reviews_v2';

export const INITIAL_REVIEWS: AppReview[] = [];

export function getStoredReviews(): AppReview[] {
  try {
    // Clean up legacy demo reviews/likes/reports keys from pre-launch builds
    localStorage.removeItem('lixono_dia_reviews_v1');
    localStorage.removeItem('lixono_dia_liked_reviews_v1');
    localStorage.removeItem('lixono_dia_reports_v6');

    const raw = localStorage.getItem(STORAGE_REVIEWS_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_REVIEWS_KEY, JSON.stringify(INITIAL_REVIEWS));
      return INITIAL_REVIEWS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_REVIEWS;
  }
}

export function saveStoredReviews(reviews: AppReview[]): void {
  try {
    localStorage.setItem(STORAGE_REVIEWS_KEY, JSON.stringify(reviews));
  } catch (e) {
    console.error('Error saving reviews', e);
  }
}
