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
  "Processos e tarefas",
  "Discos e armazenamento",
  "Busca e texto",
  "Compactação e arquivos",
  "Desenvolvimento e Git",
  "Logs e diagnóstico",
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
  {
    name: "Listar processos",
    code: "ps aux",
    description: "Exibe os processos em execução e seus usuários e recursos.",
    category: "Processos e tarefas",
  },
  {
    name: "Acompanhar processos",
    code: "top",
    description: "Atualiza em tempo real a lista de processos e o uso de recursos.",
    category: "Processos e tarefas",
  },
  {
    name: "Monitor interativo de processos",
    code: "htop",
    description: "Abre um monitor interativo de processos; pode exigir instalação prévia.",
    category: "Processos e tarefas",
  },
  {
    name: "Encontrar processo pelo nome",
    code: "pgrep -a nome-do-processo",
    description: "Mostra os PIDs e comandos que correspondem ao nome informado.",
    category: "Processos e tarefas",
  },
  {
    name: "Encerrar processo pelo PID",
    code: "kill PID",
    description: "Solicita o encerramento do processo indicado. Confira o PID antes de executar.",
    category: "Processos e tarefas",
  },
  {
    name: "Ver sistemas de arquivos montados",
    code: "lsblk -f",
    description: "Lista discos, partições, sistemas de arquivos e pontos de montagem.",
    category: "Discos e armazenamento",
  },
  {
    name: "Uso de disco por pasta",
    code: "du -sh ~/Documentos",
    description: "Calcula o espaço ocupado pela pasta indicada em formato legível.",
    category: "Discos e armazenamento",
  },
  {
    name: "Uso de disco em tempo real",
    code: "watch -n 2 df -h",
    description: "Atualiza a cada dois segundos o espaço livre dos sistemas de arquivos.",
    category: "Discos e armazenamento",
  },
  {
    name: "Verificar espaço de inodes",
    code: "df -i",
    description: "Exibe o uso de inodes, útil quando não é possível criar novos arquivos.",
    category: "Discos e armazenamento",
  },
  {
    name: "Localizar arquivo pelo nome",
    code: "find ~/Documentos -type f -name '*.pdf'",
    description: "Procura arquivos PDF dentro da pasta indicada e suas subpastas.",
    category: "Busca e texto",
  },
  {
    name: "Buscar texto em arquivos",
    code: "grep -Rni 'termo' ~/Documentos",
    description: "Procura um termo sem diferenciar maiúsculas e mostra arquivo e linha.",
    category: "Busca e texto",
  },
  {
    name: "Contar linhas de um arquivo",
    code: "wc -l arquivo.txt",
    description: "Conta quantas linhas existem no arquivo informado.",
    category: "Busca e texto",
  },
  {
    name: "Mostrar o início de um arquivo",
    code: "head -n 20 arquivo.txt",
    description: "Exibe as primeiras vinte linhas do arquivo.",
    category: "Busca e texto",
  },
  {
    name: "Acompanhar o final de um log",
    code: "tail -f /var/log/syslog",
    description: "Mostra novas linhas adicionadas ao log. O caminho varia por distribuição.",
    category: "Busca e texto",
  },
  {
    name: "Criar arquivo compactado tar.gz",
    code: "tar -czf backup.tar.gz pasta/",
    description: "Compacta a pasta indicada em um arquivo tar.gz.",
    category: "Compactação e arquivos",
  },
  {
    name: "Extrair arquivo tar.gz",
    code: "tar -xzf backup.tar.gz",
    description: "Extrai o conteúdo do arquivo tar.gz na pasta atual.",
    category: "Compactação e arquivos",
  },
  {
    name: "Listar conteúdo de arquivo tar",
    code: "tar -tf backup.tar.gz",
    description: "Lista os arquivos dentro do pacote sem extraí-los.",
    category: "Compactação e arquivos",
  },
  {
    name: "Compactar com ZIP",
    code: "zip -r arquivos.zip pasta/",
    description: "Cria um arquivo ZIP com a pasta e seu conteúdo.",
    category: "Compactação e arquivos",
  },
  {
    name: "Descompactar ZIP",
    code: "unzip arquivos.zip -d destino/",
    description: "Extrai o arquivo ZIP para a pasta indicada.",
    category: "Compactação e arquivos",
  },
  {
    name: "Ver estado do repositório Git",
    code: "git status",
    description: "Resume arquivos alterados, preparados e ainda não rastreados.",
    category: "Desenvolvimento e Git",
  },
  {
    name: "Ver histórico recente do Git",
    code: "git log --oneline -10",
    description: "Mostra os dez commits mais recentes em formato compacto.",
    category: "Desenvolvimento e Git",
  },
  {
    name: "Comparar alterações no Git",
    code: "git diff",
    description: "Exibe alterações ainda não preparadas para commit.",
    category: "Desenvolvimento e Git",
  },
  {
    name: "Criar branch no Git",
    code: "git switch -c minha-branch",
    description: "Cria e muda para uma nova branch local.",
    category: "Desenvolvimento e Git",
  },
  {
    name: "Ver versão do Python",
    code: "python3 --version",
    description: "Exibe a versão do interpretador Python 3 disponível.",
    category: "Desenvolvimento e Git",
  },
  {
    name: "Ver serviços com falha",
    code: "systemctl --failed",
    description: "Lista unidades do systemd que estão em estado de falha.",
    category: "Logs e diagnóstico",
  },
  {
    name: "Consultar log de um serviço",
    code: "journalctl -u nome-do-servico -n 50",
    description: "Mostra as cinquenta entradas mais recentes do serviço indicado.",
    category: "Logs e diagnóstico",
  },
  {
    name: "Consultar erros recentes do sistema",
    code: "journalctl -p err -b",
    description: "Filtra erros registrados desde a inicialização atual.",
    category: "Logs e diagnóstico",
  },
  {
    name: "Ver informações de uma porta",
    code: "sudo lsof -i :8080",
    description: "Identifica processos usando a porta 8080; requer lsof e pode pedir senha.",
    category: "Logs e diagnóstico",
  },
  {
    name: "Testar resolução DNS",
    code: "getent hosts example.com",
    description: "Consulta a resolução do nome usando a configuração do sistema.",
    category: "Logs e diagnóstico",
  },
];
