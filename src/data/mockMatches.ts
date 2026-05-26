export interface MockMatch {
  id: string;
  home: string;
  away: string;
  kickoff: string;
}

export const MOCK_MATCHES: MockMatch[] = [
  { id: "1", home: "Flamengo", away: "Palmeiras", kickoff: "Sáb 16:00" },
  { id: "2", home: "Corinthians", away: "São Paulo", kickoff: "Sáb 18:30" },
  { id: "3", home: "Grêmio", away: "Internacional", kickoff: "Sáb 21:00" },
  { id: "4", home: "Atlético-MG", away: "Cruzeiro", kickoff: "Dom 11:00" },
  { id: "5", home: "Vasco", away: "Botafogo", kickoff: "Dom 16:00" },
  { id: "6", home: "Fluminense", away: "Bahia", kickoff: "Dom 18:30" },
  { id: "7", home: "Santos", away: "Fortaleza", kickoff: "Dom 20:00" },
  { id: "8", home: "Athletico-PR", away: "Coritiba", kickoff: "Seg 20:00" },
  { id: "9", home: "Cuiabá", away: "Goiás", kickoff: "Seg 21:30" },
  { id: "10", home: "Bragantino", away: "Juventude", kickoff: "Ter 19:00" },
];