export function slugifyDoctor(fullName: string): string {
    return (
      'dr-' +
      fullName
        .normalize('NFD')                 // quita acentos
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, '')     // caracteres raros
        .replace(/\s+/g, '-')             // espacios → guiones
        .replace(/-+/g, '-')              // guiones dobles
    );
  }