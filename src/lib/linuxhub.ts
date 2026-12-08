export const distributions = [
  "Ubuntu",
  "Debian",
  "Mint",
  "Fedora",
  "Arch",
  "Manjaro",
  "Kali",
  "Pop!_OS",
  "Zorin",
  "EndeavourOS",
  "openSUSE",
  "Outra",
];
export const themes = ["default", "distribution", "custom"] as const;
export function distroTheme(distribution: string) {
  if (["Arch", "Fedora"].includes(distribution)) return "blue";
  if (["Mint", "Manjaro"].includes(distribution)) return "green";
  if (distribution === "Ubuntu") return "orange";
  if (distribution === "Kali") return "kali";
  if (distribution === "Debian") return "red";
  return "default";
}
export function resolvedDistribution(selected: string, manual: string) {
  return selected === "Outra" ? manual.trim() : selected;
}
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | LinuxHub` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | LinuxHub` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
export const categories = [
  "Todos",
  "Arquivos e pastas",
  "Atualização do sistema",
  "Instalação de programas",
  "Rede",
  "Usuários e permissões",
  "Informações do sistema",
];
export const commands = [
  {
    name: "Listar arquivos",
    code: "ls -lah",
    description: "Lista arquivos, incluindo ocultos, com tamanhos legíveis.",
    category: "Arquivos e pastas",
  },
  {
    name: "Diretório atual",
    code: "pwd",
    description: "Mostra o caminho completo do diretório atual.",
    category: "Arquivos e pastas",
  },
  {
    name: "Criar uma pasta",
    code: "mkdir minha-pasta",
    description: "Cria uma pasta chamada minha-pasta.",
    category: "Arquivos e pastas",
  },
  {
    name: "Copiar um arquivo",
    code: "cp origem.txt destino.txt",
    description: "Copia um arquivo para outro caminho.",
    category: "Arquivos e pastas",
  },
  {
    name: "Mover um arquivo",
    code: "mv arquivo.txt pasta/",
    description: "Move um arquivo para a pasta indicada.",
    category: "Arquivos e pastas",
  },
  {
    name: "Ler um arquivo",
    code: "cat arquivo.txt",
    description: "Exibe o conteúdo de um arquivo de texto.",
    category: "Arquivos e pastas",
  },
  {
    name: "Atualizar repositórios APT",
    code: "sudo apt update",
    description: "Atualiza a lista de pacotes. Ubuntu, Debian, Mint e derivados.",
    category: "Atualização do sistema",
  },
  {
    name: "Atualizar pacotes APT",
    code: "sudo apt upgrade",
    description: "Atualiza pacotes instalados. Revise as alterações antes de confirmar.",
    category: "Atualização do sistema",
  },
  {
    name: "Atualizar Fedora",
    code: "sudo dnf upgrade",
    description: "Atualiza os pacotes no Fedora.",
    category: "Atualização do sistema",
  },
  {
    name: "Atualizar Arch",
    code: "sudo pacman -Syu",
    description: "Atualiza repositórios e pacotes no Arch e derivados.",
    category: "Atualização do sistema",
  },
  {
    name: "Instalar com APT",
    code: "sudo apt install nome-do-pacote",
    description: "Substitua nome-do-pacote pelo programa desejado. Debian e derivados.",
    category: "Instalação de programas",
  },
  {
    name: "Instalar com DNF",
    code: "sudo dnf install nome-do-pacote",
    description: "Instala um pacote no Fedora.",
    category: "Instalação de programas",
  },
  {
    name: "Instalar com Pacman",
    code: "sudo pacman -S nome-do-pacote",
    description: "Instala um pacote no Arch e derivados.",
    category: "Instalação de programas",
  },
  {
    name: "Buscar Flatpaks",
    code: "flatpak search nome",
    description: "Busca aplicativos nos repositórios Flatpak configurados.",
    category: "Instalação de programas",
  },
  {
    name: "Endereços de rede",
    code: "ip addr",
    description: "Exibe interfaces e endereços de rede.",
    category: "Rede",
  },
  {
    name: "Testar conexão",
    code: "ping -c 4 example.com",
    description: "Envia quatro pacotes para testar a conectividade.",
    category: "Rede",
  },
  {
    name: "Conexões ativas",
    code: "ss -tun",
    description: "Lista conexões TCP e UDP.",
    category: "Rede",
  },
  {
    name: "Usuário atual",
    code: "whoami",
    description: "Mostra o nome do usuário conectado.",
    category: "Usuários e permissões",
  },
  {
    name: "Identidade e grupos",
    code: "id",
    description: "Exibe o identificador do usuário e seus grupos.",
    category: "Usuários e permissões",
  },
  {
    name: "Permissão de execução",
    code: "chmod u+x script.sh",
    description: "Permite ao proprietário executar o script indicado. Revise o script antes.",
    category: "Usuários e permissões",
  },
  {
    name: "Informações do kernel",
    code: "uname -a",
    description: "Exibe informações do kernel e da arquitetura.",
    category: "Informações do sistema",
  },
  {
    name: "Memória disponível",
    code: "free -h",
    description: "Mostra uso de RAM e swap em formato legível.",
    category: "Informações do sistema",
  },
  {
    name: "Espaço em disco",
    code: "df -h",
    description: "Exibe o espaço disponível nos sistemas de arquivos.",
    category: "Informações do sistema",
  },
  {
    name: "Informações do processador",
    code: "lscpu",
    description: "Mostra informações sobre a CPU.",
    category: "Informações do sistema",
  },
];
