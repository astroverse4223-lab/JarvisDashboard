/**
 * Command Processor - Executes real commands
 * Provides actual functionality beyond mock responses
 */

interface CommandResult {
  success: boolean;
  output: string;
  data?: any;
}

export class CommandProcessor {
  private commandHistory: string[] = [];

  /**
   * Execute a command and return real results
   */
  async execute(command: string): Promise<CommandResult> {
    const parts = command.trim().toLowerCase().split(' ');
    const cmd = parts[0];
    const args = parts.slice(1);

    this.commandHistory.push(command);

    try {
      switch (cmd) {
        case 'help':
          return this.help();
        
        case 'clear':
          return { success: true, output: 'Console cleared' };
        
        case 'system':
        case 'sysinfo':
          return this.getSystemInfo();
        
        case 'time':
          return this.getTime();
        
        case 'calc':
        case 'calculate':
          return this.calculate(args.join(' '));
        
        case 'weather':
          return await this.getWeather(args[0] || 'New York');
        
        case 'ip':
          return await this.getIPInfo();
        
        case 'crypto':
          return await this.getCryptoPrices();
        
        case 'joke':
          return await this.getJoke();
        
        case 'quote':
          return await this.getQuote();
        
        case 'base64':
          return this.base64(args[0], args.slice(1).join(' '));
        
        case 'hash':
          return await this.hash(args[0], args.slice(1).join(' '));
        
        case 'uuid':
          return this.generateUUID();
        
        case 'random':
          return this.random(args);
        
        case 'ping':
          return await this.ping(args[0]);
        
        case 'echo':
          return { success: true, output: args.join(' ') };
        
        case 'history':
          return this.showHistory();
        
        case 'about':
          return this.about();
        
        // Practical Developer Tools
        case 'json':
          return this.formatJSON(args.join(' '));
        
        case 'jwt':
          return this.decodeJWT(args[0]);
        
        case 'url':
          return this.urlTools(args[0], args.slice(1).join(' '));
        
        case 'color':
          return this.colorConvert(args[0]);
        
        case 'lorem':
          return this.loremIpsum(parseInt(args[0]) || 5);
        
        case 'password':
        case 'pwd':
          return this.generatePassword(parseInt(args[0]) || 16);
        
        case 'slug':
          return this.slugify(args.join(' '));
        
        case 'case':
          return this.changeCase(args[0], args.slice(1).join(' '));
        
        case 'diff':
          return this.dateDiff(args[0], args[1]);
        
        case 'age':
          return this.calculateAge(args.join(' '));
        
        case 'countdown':
          return this.countdown(args.join(' '));
        
        case 'whois':
          return await this.whois(args[0]);
        
        case 'github':
          return await this.githubRepo(args[0]);
        
        case 'npm':
          return await this.npmPackage(args[0]);
        
        case 'qr':
          return this.generateQR(args.join(' '));
        
        case 'morse':
          return this.morseCode(args[0], args.slice(1).join(' '));
        
        case 'reverse':
          return this.reverseText(args.join(' '));
        
        case 'count':
          return this.wordCount(args.join(' '));
        
        case 'bin':
        case 'hex':
        case 'oct':
          return this.baseConvert(cmd, args.join(' '));
        
        case 'sort':
          return this.sortLines(args.join(' '));
        
        case 'unique':
          return this.uniqueLines(args.join(' '));
        
        case 'regex':
          return this.regexTest(args[0], args.slice(1).join(' '));
        
        case 'currency':
          return await this.convertCurrency(args[0], args[1], args[2]);
        
        default:
          return {
            success: false,
            output: `Command '${cmd}' not recognized. Type 'help' for available commands.`
          };
      }
    } catch (error) {
      return {
        success: false,
        output: `Error executing command: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  private help(): CommandResult {
    const commands = [
      '📋 AVAILABLE COMMANDS:',
      '',
      '🔧 DEVELOPER TOOLS:',
      '  json <data>        - Format/validate JSON',
      '  jwt <token>        - Decode JWT token',
      '  url <e|d> <text>   - Encode/decode URL',
      '  color <hex>        - Convert color formats',
      '  password [length]  - Generate secure password',
      '  slug <text>        - Convert to URL slug',
      '  case <type> <text> - Change text case (upper/lower/title)',
      '  github <user/repo> - Get GitHub repo info',
      '  npm <package>      - Get npm package info',
      '  regex <pattern> <text> - Test regex pattern',
      '  qr <text>          - Generate QR code URL',
      '',
      '📊 UTILITIES:',
      '  calc <expr>    - Calculate math expressions',
      '  base64 <e|d>   - Encode/decode base64',
      '  hash <algo>    - Generate hash (sha256, sha1)',
      '  uuid           - Generate UUID',
      '  random <max>   - Random number',
      '  lorem [words]  - Generate Lorem Ipsum',
      '  morse <e|d>    - Morse code encoder/decoder',
      '  reverse <text> - Reverse text',
      '  count <text>   - Word/character count',
      '  bin/hex/oct    - Number base conversion',
      '  sort <text>    - Sort lines',
      '  unique <text>  - Remove duplicate lines',
      '',
      '🌐 WEB/API:',
      '  weather <city> - Live weather data',
      '  ip             - Your IP & location',
      '  crypto         - Cryptocurrency prices',
      '  currency <amt> <from> <to> - Convert currency',
      '  whois <domain> - Domain WHOIS lookup',
      '  ping <url>     - Network latency test',
      '',
      '📅 TIME/DATE:',
      '  time           - Detailed time info',
      '  age <date>     - Calculate age',
      '  diff <d1> <d2> - Date difference',
      '  countdown <date> - Days until date',
      '',
      '💻 SYSTEM:',
      '  system         - Browser/system info',
      '  history        - Command history',
      '  clear          - Clear console',
      '  about          - About J.A.R.V.I.S.',
      '',
      '🎲 FUN:',
      '  joke           - Random joke',
      '  quote          - Inspirational quote',
    ];
    return { success: true, output: commands.join('\n') };
  }

  private getSystemInfo(): CommandResult {
    try {
      const memory = (performance as any).memory;
      const memoryInfo = memory ? 
        `${(memory.usedJSHeapSize / 1048576).toFixed(2)} MB / ${(memory.jsHeapSizeLimit / 1048576).toFixed(2)} MB` : 
        'Not available';
      
      const info = [
        '💻 SYSTEM INFORMATION:',
        '',
        `  Browser: ${navigator.userAgent.split(' ')[0] || 'Unknown'}`,
        `  Platform: ${navigator.platform || 'Unknown'}`,
        `  Language: ${navigator.language || 'Unknown'}`,
        `  Online: ${navigator.onLine ? '✓ Connected' : '✗ Offline'}`,
        `  CPU Cores: ${navigator.hardwareConcurrency || 'Unknown'}`,
        `  Memory: ${memoryInfo}`,
        `  Screen: ${window.screen.width}x${window.screen.height}`,
        `  Viewport: ${window.innerWidth}x${window.innerHeight}`,
        `  Color Depth: ${window.screen.colorDepth}-bit`,
        `  Pixel Ratio: ${window.devicePixelRatio}x`,
        `  Timezone: ${Intl.DateTimeFormat().resolvedOptions().timeZone}`,
      ];
      return { success: true, output: info.join('\n') };
    } catch (error) {
      return { 
        success: false, 
        output: `Error retrieving system info: ${error instanceof Error ? error.message : 'Unknown'}` 
      };
    }
  }

  private getTime(): CommandResult {
    const now = new Date();
    const info = [
      '⏰ TIME INFORMATION:',
      '',
      `  Local Time: ${now.toLocaleTimeString()}`,
      `  Local Date: ${now.toLocaleDateString()}`,
      `  UTC Time: ${now.toUTCString()}`,
      `  ISO 8601: ${now.toISOString()}`,
      `  Unix Timestamp: ${Math.floor(now.getTime() / 1000)}`,
      `  Day of Week: ${now.toLocaleDateString('en-US', { weekday: 'long' })}`,
      `  Week: ${this.getWeekNumber(now)}`,
    ];
    return { success: true, output: info.join('\n') };
  }

  private getWeekNumber(date: Date): number {
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
    return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
  }

  private calculate(expression: string): CommandResult {
    try {
      // Safe eval alternative - only allow numbers and basic operators
      const sanitized = expression.replace(/[^0-9+\-*/.()%\s]/g, '');
      if (!sanitized) {
        return { success: false, output: 'Invalid expression' };
      }
      
      const result = Function(`'use strict'; return (${sanitized})`)();
      return {
        success: true,
        output: `Result: ${result}`
      };
    } catch (error) {
      return {
        success: false,
        output: 'Invalid mathematical expression'
      };
    }
  }

  private async getWeather(city: string): Promise<CommandResult> {
    if (!city || city.trim() === '') {
      return { success: false, output: 'Please specify a city name' };
    }
    
    try {
      // Using wttr.in - a free weather service
      const response = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`, {
        signal: AbortSignal.timeout(10000) // 10 second timeout
      });
      
      if (!response.ok) {
        throw new Error(`Weather service returned status ${response.status}`);
      }
      
      const data = await response.json();
      
      if (!data.current_condition || !data.nearest_area) {
        throw new Error('Invalid weather data received');
      }
      
      const current = data.current_condition[0];
      const location = data.nearest_area[0];
      
      const info = [
        `🌤️  WEATHER FOR ${location.areaName[0].value.toUpperCase()}:`,
        '',
        `  Temperature: ${current.temp_C}°C / ${current.temp_F}°F`,
        `  Feels Like: ${current.FeelsLikeC}°C / ${current.FeelsLikeF}°F`,
        `  Condition: ${current.weatherDesc[0].value}`,
        `  Humidity: ${current.humidity}%`,
        `  Wind: ${current.windspeedKmph} km/h ${current.winddir16Point}`,
        `  Pressure: ${current.pressure} mb`,
        `  Visibility: ${current.visibility} km`,
        `  UV Index: ${current.uvIndex}`,
      ];
      
      return { success: true, output: info.join('\n') };
    } catch (error) {
      return {
        success: false,
        output: `Weather unavailable: ${error instanceof Error ? error.message : 'Network error'}`
      };
    }
  }

  private async getIPInfo(): Promise<CommandResult> {
    try {
      const response = await fetch('https://ipapi.co/json/', {
        signal: AbortSignal.timeout(10000)
      });
      
      if (!response.ok) throw new Error('IP API unavailable');
      
      const data = await response.json();
      
      const info = [
        '🌐 IP INFORMATION:',
        '',
        `  IP Address: ${data.ip || 'Unknown'}`,
        `  Location: ${data.city || 'Unknown'}, ${data.region || ''}, ${data.country_name || 'Unknown'}`,
        `  Coordinates: ${data.latitude || 'N/A'}, ${data.longitude || 'N/A'}`,
        `  Timezone: ${data.timezone || 'Unknown'}`,
        `  ISP: ${data.org || 'Unknown'}`,
        `  ASN: ${data.asn || 'Unknown'}`,
      ];
      
      return { success: true, output: info.join('\n') };
    } catch (error) {
      return { 
        success: false, 
        output: `IP info unavailable: ${error instanceof Error ? error.message : 'Network error'}` 
      };
    }
  }

  private async getCryptoPrices(): Promise<CommandResult> {
    try {
      const response = await fetch(
        'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,cardano&vs_currencies=usd&include_24hr_change=true',
        { signal: AbortSignal.timeout(10000) }
      );
      
      if (!response.ok) throw new Error('Crypto API unavailable');
      
      const data = await response.json();
      
      const info = [
        '💰 CRYPTOCURRENCY PRICES:',
        '',
        `  Bitcoin (BTC): $${data.bitcoin.usd.toLocaleString()} (${data.bitcoin.usd_24h_change > 0 ? '+' : ''}${data.bitcoin.usd_24h_change.toFixed(2)}%)`,
        `  Ethereum (ETH): $${data.ethereum.usd.toLocaleString()} (${data.ethereum.usd_24h_change > 0 ? '+' : ''}${data.ethereum.usd_24h_change.toFixed(2)}%)`,
        `  Cardano (ADA): $${data.cardano.usd.toLocaleString()} (${data.cardano.usd_24h_change > 0 ? '+' : ''}${data.cardano.usd_24h_change.toFixed(2)}%)`,
      ];
      
      return { success: true, output: info.join('\n') };
    } catch (error) {
      return { 
        success: false, 
        output: `Crypto prices unavailable: ${error instanceof Error ? error.message : 'Network error'}` 
      };
    }
  }

  private async getJoke(): Promise<CommandResult> {
    try {
      const response = await fetch('https://official-joke-api.appspot.com/random_joke', {
        signal: AbortSignal.timeout(10000)
      });
      
      if (!response.ok) throw new Error('Joke API unavailable');
      
      const data = await response.json();
      return {
        success: true,
        output: `😄 ${data.setup}\n\n${data.punchline}`
      };
    } catch (error) {
      return { 
        success: false, 
        output: `Joke unavailable: ${error instanceof Error ? error.message : 'Network error'}` 
      };
    }
  }

  private async getQuote(): Promise<CommandResult> {
    try {
      const response = await fetch('https://api.quotable.io/random', {
        signal: AbortSignal.timeout(10000)
      });
      
      if (!response.ok) throw new Error('Quote API unavailable');
      
      const data = await response.json();
      return {
        success: true,
        output: `💭 "${data.content}"\n\n   — ${data.author}`
      };
    } catch (error) {
      return { 
        success: false, 
        output: `Quote unavailable: ${error instanceof Error ? error.message : 'Network error'}` 
      };
    }
  }

  private base64(action: string, text: string): CommandResult {
    try {
      if (action === 'e' || action === 'encode') {
        return { success: true, output: btoa(text) };
      } else if (action === 'd' || action === 'decode') {
        return { success: true, output: atob(text) };
      } else {
        return { success: false, output: 'Use: base64 <e|d> <text>' };
      }
    } catch (error) {
      return { success: false, output: 'Base64 operation failed' };
    }
  }

  private async hash(algo: string, text: string): Promise<CommandResult> {
    try {
      const encoder = new TextEncoder();
      const data = encoder.encode(text);
      
      let hashAlgo: string;
      switch (algo) {
        case 'sha256':
          hashAlgo = 'SHA-256';
          break;
        case 'sha1':
          hashAlgo = 'SHA-1';
          break;
        case 'sha512':
          hashAlgo = 'SHA-512';
          break;
        default:
          return { success: false, output: 'Supported: sha1, sha256, sha512' };
      }
      
      const hashBuffer = await crypto.subtle.digest(hashAlgo, data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      
      return { success: true, output: hashHex };
    } catch (error) {
      return { success: false, output: 'Hash operation failed' };
    }
  }

  private generateUUID(): CommandResult {
    const uuid = crypto.randomUUID();
    return { success: true, output: uuid };
  }

  private random(args: string[]): CommandResult {
    const max = parseInt(args[0]) || 100;
    const value = Math.floor(Math.random() * max);
    return { success: true, output: `Random number (0-${max}): ${value}` };
  }

  private async ping(url: string): Promise<CommandResult> {
    if (!url) {
      return { success: false, output: 'Usage: ping <url>' };
    }
    
    try {
      const fullUrl = url.startsWith('http') ? url : `https://${url}`;
      const start = performance.now();
      
      await fetch(fullUrl, { 
        method: 'HEAD',
        signal: AbortSignal.timeout(10000)
      });
      
      const duration = (performance.now() - start).toFixed(2);
      return { success: true, output: `Ping to ${url}: ${duration}ms` };
    } catch (error) {
      return { 
        success: false, 
        output: `Could not reach ${url}: ${error instanceof Error ? error.message : 'Network error'}` 
      };
    }
  }

  // ============= DEVELOPER TOOLS =============

  private formatJSON(input: string): CommandResult {
    try {
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, 2);
      return { success: true, output: `✅ Valid JSON:\n\n${formatted}` };
    } catch (error) {
      return { 
        success: false, 
        output: `❌ Invalid JSON: ${error instanceof Error ? error.message : 'Parse error'}` 
      };
    }
  }

  private decodeJWT(token: string): CommandResult {
    if (!token) {
      return { success: false, output: 'Usage: jwt <token>' };
    }
    
    try {
      const parts = token.split('.');
      if (parts.length !== 3) {
        return { success: false, output: 'Invalid JWT format' };
      }
      
      const header = JSON.parse(atob(parts[0]));
      const payload = JSON.parse(atob(parts[1]));
      
      const result = [
        '🔐 JWT DECODED:',
        '',
        'HEADER:',
        JSON.stringify(header, null, 2),
        '',
        'PAYLOAD:',
        JSON.stringify(payload, null, 2),
        '',
        `Issued: ${payload.iat ? new Date(payload.iat * 1000).toLocaleString() : 'N/A'}`,
        `Expires: ${payload.exp ? new Date(payload.exp * 1000).toLocaleString() : 'N/A'}`,
      ];
      
      return { success: true, output: result.join('\n') };
    } catch (error) {
      return { success: false, output: 'Failed to decode JWT' };
    }
  }

  private urlTools(action: string, text: string): CommandResult {
    try {
      if (action === 'e' || action === 'encode') {
        return { success: true, output: encodeURIComponent(text) };
      } else if (action === 'd' || action === 'decode') {
        return { success: true, output: decodeURIComponent(text) };
      } else {
        return { success: false, output: 'Usage: url <e|d> <text>' };
      }
    } catch (error) {
      return { success: false, output: 'URL operation failed' };
    }
  }

  private colorConvert(color: string): CommandResult {
    if (!color) {
      return { success: false, output: 'Usage: color <hex>' };
    }
    
    try {
      const hex = color.replace('#', '');
      if (!/^[0-9A-F]{6}$/i.test(hex)) {
        return { success: false, output: 'Invalid hex color (use format: #RRGGBB)' };
      }
      
      const r = parseInt(hex.substring(0, 2), 16);
      const g = parseInt(hex.substring(2, 4), 16);
      const b = parseInt(hex.substring(4, 6), 16);
      
      const result = [
        `🎨 COLOR CONVERSION FOR #${hex.toUpperCase()}:`,
        '',
        `  RGB: rgb(${r}, ${g}, ${b})`,
        `  RGB Decimal: ${r}, ${g}, ${b}`,
        `  RGB Percent: ${(r/255*100).toFixed(1)}%, ${(g/255*100).toFixed(1)}%, ${(b/255*100).toFixed(1)}%`,
        `  HSL: hsl(${this.rgbToHsl(r, g, b)})`,
      ];
      
      return { success: true, output: result.join('\n') };
    } catch (error) {
      return { success: false, output: 'Color conversion failed' };
    }
  }

  private rgbToHsl(r: number, g: number, b: number): string {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s, l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        case b: h = ((r - g) / d + 4) / 6; break;
      }
    } else {
      s = 0;
    }

    return `${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%`;
  }

  private generatePassword(length: number = 16): CommandResult {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
    const array = new Uint32Array(length);
    crypto.getRandomValues(array);
    
    let password = '';
    for (let i = 0; i < length; i++) {
      password += chars[array[i] % chars.length];
    }
    
    return { 
      success: true, 
      output: `🔐 Generated Password (${length} chars):\n\n${password}\n\n⚠️  Copy this now - it won't be shown again!` 
    };
  }

  private slugify(text: string): CommandResult {
    if (!text) {
      return { success: false, output: 'Usage: slug <text>' };
    }
    
    const slug = text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
    
    return { success: true, output: slug };
  }

  private changeCase(type: string, text: string): CommandResult {
    if (!text) {
      return { success: false, output: 'Usage: case <upper|lower|title|camel|snake> <text>' };
    }
    
    let result: string;
    switch (type) {
      case 'upper':
        result = text.toUpperCase();
        break;
      case 'lower':
        result = text.toLowerCase();
        break;
      case 'title':
        result = text.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
        break;
      case 'camel':
        result = text.replace(/[-_\s]+(.)?/g, (_, c) => c ? c.toUpperCase() : '');
        break;
      case 'snake':
        result = text.toLowerCase().replace(/\s+/g, '_');
        break;
      default:
        return { success: false, output: 'Type must be: upper, lower, title, camel, or snake' };
    }
    
    return { success: true, output: result };
  }

  private loremIpsum(words: number = 50): CommandResult {
    const lorem = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum';
    const loremWords = lorem.split(' ');
    
    const result: string[] = [];
    for (let i = 0; i < words; i++) {
      result.push(loremWords[i % loremWords.length]);
    }
    
    return { success: true, output: result.join(' ') };
  }

  private dateDiff(date1: string, date2: string): CommandResult {
    try {
      const d1 = new Date(date1 || Date.now());
      const d2 = new Date(date2 || Date.now());
      
      const diff = Math.abs(d2.getTime() - d1.getTime());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      
      return {
        success: true,
        output: `📅 Date Difference:\n\n  ${days} days, ${hours} hours, ${minutes} minutes`
      };
    } catch (error) {
      return { success: false, output: 'Invalid date format. Use: YYYY-MM-DD' };
    }
  }

  private calculateAge(birthdate: string): CommandResult {
    try {
      const birth = new Date(birthdate);
      const today = new Date();
      
      let age = today.getFullYear() - birth.getFullYear();
      const monthDiff = today.getMonth() - birth.getMonth();
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
      }
      
      const nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
      if (nextBirthday < today) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
      }
      
      const daysUntil = Math.ceil((nextBirthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      
      return {
        success: true,
        output: `🎂 Age: ${age} years old\n   Next birthday in ${daysUntil} days`
      };
    } catch (error) {
      return { success: false, output: 'Usage: age <YYYY-MM-DD>' };
    }
  }

  private countdown(targetDate: string): CommandResult {
    try {
      const target = new Date(targetDate);
      const now = new Date();
      const diff = target.getTime() - now.getTime();
      
      if (diff < 0) {
        return { success: false, output: 'Date is in the past!' };
      }
      
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      
      return {
        success: true,
        output: `⏰ Countdown to ${target.toDateString()}:\n\n  ${days} days, ${hours} hours, ${minutes} minutes`
      };
    } catch (error) {
      return { success: false, output: 'Usage: countdown <YYYY-MM-DD>' };
    }
  }

  private async whois(domain: string): Promise<CommandResult> {
    if (!domain) {
      return { success: false, output: 'Usage: whois <domain>' };
    }
    
    try {
      // Using DNS API to check domain
      const response = await fetch(`https://dns.google/resolve?name=${domain}&type=A`, {
        signal: AbortSignal.timeout(10000)
      });
      
      if (!response.ok) throw new Error('DNS lookup failed');
      
      const data = await response.json();
      
      const result = [
        `🌐 DOMAIN INFO: ${domain}`,
        '',
        `  Status: ${data.Answer ? '✅ Registered' : '❌ Not found'}`,
      ];
      
      if (data.Answer) {
        data.Answer.forEach((record: any) => {
          result.push(`  IP: ${record.data}`);
        });
      }
      
      return { success: true, output: result.join('\n') };
    } catch (error) {
      return { success: false, output: 'Domain lookup failed' };
    }
  }

  private async githubRepo(repo: string): Promise<CommandResult> {
    if (!repo || !repo.includes('/')) {
      return { success: false, output: 'Usage: github <user/repo>' };
    }
    
    try {
      const response = await fetch(`https://api.github.com/repos/${repo}`, {
        signal: AbortSignal.timeout(10000)
      });
      
      if (!response.ok) throw new Error('Repo not found');
      
      const data = await response.json();
      
      const result = [
        `📦 GITHUB: ${data.full_name}`,
        '',
        `  Description: ${data.description || 'No description'}`,
        `  ⭐ Stars: ${data.stargazers_count.toLocaleString()}`,
        `  🍴 Forks: ${data.forks_count.toLocaleString()}`,
        `  👁️  Watchers: ${data.watchers_count.toLocaleString()}`,
        `  🐛 Issues: ${data.open_issues_count}`,
        `  Language: ${data.language || 'Unknown'}`,
        `  License: ${data.license?.name || 'None'}`,
        `  Created: ${new Date(data.created_at).toLocaleDateString()}`,
        `  Updated: ${new Date(data.updated_at).toLocaleDateString()}`,
        `  URL: ${data.html_url}`,
      ];
      
      return { success: true, output: result.join('\n') };
    } catch (error) {
      return { success: false, output: 'GitHub repo not found' };
    }
  }

  private async npmPackage(packageName: string): Promise<CommandResult> {
    if (!packageName) {
      return { success: false, output: 'Usage: npm <package>' };
    }
    
    try {
      const response = await fetch(`https://registry.npmjs.org/${packageName}`, {
        signal: AbortSignal.timeout(10000)
      });
      
      if (!response.ok) throw new Error('Package not found');
      
      const data = await response.json();
      const latest = data['dist-tags'].latest;
      const info = data.versions[latest];
      
      const result = [
        `📦 NPM: ${data.name}`,
        '',
        `  Description: ${data.description || 'No description'}`,
        `  Version: ${latest}`,
        `  License: ${info.license || 'Unknown'}`,
        `  Author: ${typeof info.author === 'string' ? info.author : info.author?.name || 'Unknown'}`,
        `  Homepage: ${data.homepage || 'N/A'}`,
        `  Repository: ${typeof data.repository === 'string' ? data.repository : data.repository?.url || 'N/A'}`,
        `  Downloads: Check npmjs.com for stats`,
      ];
      
      return { success: true, output: result.join('\n') };
    } catch (error) {
      return { success: false, output: 'NPM package not found' };
    }
  }

  private generateQR(text: string): CommandResult {
    if (!text) {
      return { success: false, output: 'Usage: qr <text>' };
    }
    
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(text)}`;
    
    return {
      success: true,
      output: `📱 QR Code Generated!\n\nURL: ${qrUrl}\n\nOpen this URL to see your QR code.`
    };
  }

  private morseCode(action: string, text: string): CommandResult {
    const morseMap: Record<string, string> = {
      'a': '.-', 'b': '-...', 'c': '-.-.', 'd': '-..', 'e': '.', 'f': '..-.',
      'g': '--.', 'h': '....', 'i': '..', 'j': '.---', 'k': '-.-', 'l': '.-..',
      'm': '--', 'n': '-.', 'o': '---', 'p': '.--.', 'q': '--.-', 'r': '.-.',
      's': '...', 't': '-', 'u': '..-', 'v': '...-', 'w': '.--', 'x': '-..-',
      'y': '-.--', 'z': '--..', '0': '-----', '1': '.----', '2': '..---',
      '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...',
      '8': '---..', '9': '----.', ' ': '/'
    };
    
    if (action === 'e' || action === 'encode') {
      const morse = text.toLowerCase()
        .split('')
        .map(char => morseMap[char] || char)
        .join(' ');
      return { success: true, output: morse };
    } else if (action === 'd' || action === 'decode') {
      const reverseMap = Object.fromEntries(Object.entries(morseMap).map(([k, v]) => [v, k]));
      const decoded = text.split(' ')
        .map(code => reverseMap[code] || code)
        .join('');
      return { success: true, output: decoded };
    } else {
      return { success: false, output: 'Usage: morse <e|d> <text>' };
    }
  }

  private reverseText(text: string): CommandResult {
    return { success: true, output: text.split('').reverse().join('') };
  }

  private wordCount(text: string): CommandResult {
    if (!text) {
      return { success: false, output: 'Usage: count <text>' };
    }
    
    const words = text.trim().split(/\s+/).length;
    const chars = text.length;
    const charsNoSpace = text.replace(/\s/g, '').length;
    const lines = text.split('\n').length;
    
    return {
      success: true,
      output: `📊 Count:\n  Words: ${words}\n  Characters: ${chars}\n  Chars (no spaces): ${charsNoSpace}\n  Lines: ${lines}`
    };
  }

  private baseConvert(type: string, value: string): CommandResult {
    try {
      const num = parseInt(value);
      
      const result = [
        `🔢 Base Conversion for: ${num}`,
        '',
        `  Binary: ${num.toString(2)}`,
        `  Octal: ${num.toString(8)}`,
        `  Decimal: ${num.toString(10)}`,
        `  Hexadecimal: ${num.toString(16).toUpperCase()}`,
      ];
      
      return { success: true, output: result.join('\n') };
    } catch (error) {
      return { success: false, output: 'Invalid number' };
    }
  }

  private sortLines(text: string): CommandResult {
    const lines = text.split('\n').sort();
    return { success: true, output: lines.join('\n') };
  }

  private uniqueLines(text: string): CommandResult {
    const lines = [...new Set(text.split('\n'))];
    return { success: true, output: lines.join('\n') };
  }

  private regexTest(pattern: string, text: string): CommandResult {
    if (!pattern || !text) {
      return { success: false, output: 'Usage: regex <pattern> <text>' };
    }
    
    try {
      const regex = new RegExp(pattern, 'g');
      const matches = text.match(regex);
      
      return {
        success: true,
        output: matches 
          ? `✅ ${matches.length} match(es) found:\n\n${matches.join('\n')}` 
          : '❌ No matches found'
      };
    } catch (error) {
      return { success: false, output: 'Invalid regex pattern' };
    }
  }

  private async convertCurrency(amount: string, from: string, to: string): Promise<CommandResult> {
    if (!amount || !from || !to) {
      return { success: false, output: 'Usage: currency <amount> <from> <to> (e.g., currency 100 USD EUR)' };
    }
    
    try {
      const response = await fetch(
        `https://api.exchangerate-api.com/v4/latest/${from.toUpperCase()}`,
        { signal: AbortSignal.timeout(10000) }
      );
      
      if (!response.ok) throw new Error('Currency API unavailable');
      
      const data = await response.json();
      const rate = data.rates[to.toUpperCase()];
      
      if (!rate) {
        return { success: false, output: `Currency ${to.toUpperCase()} not found` };
      }
      
      const result = parseFloat(amount) * rate;
      
      return {
        success: true,
        output: `💱 ${amount} ${from.toUpperCase()} = ${result.toFixed(2)} ${to.toUpperCase()}\n\n   Exchange Rate: 1 ${from.toUpperCase()} = ${rate.toFixed(4)} ${to.toUpperCase()}`
      };
    } catch (error) {
      return { success: false, output: 'Currency conversion failed' };
    }
  }

  private showHistory(): CommandResult {
    if (this.commandHistory.length === 0) {
      return { success: true, output: 'No command history' };
    }
    
    const history = this.commandHistory.map((cmd, i) => `  ${i + 1}. ${cmd}`).join('\n');
    return {
      success: true,
      output: `📜 COMMAND HISTORY:\n\n${history}`
    };
  }

  private about(): CommandResult {
    const info = [
      '🤖 J.A.R.V.I.S. AI COMMAND DASHBOARD',
      '',
      '  Version: 3.14.159',
      '  Build: Production',
      '  Architecture: Web-based AI Interface',
      '  Framework: React + TypeScript + Vite',
      '  Features: Real-time command processing, system monitoring,',
      '           data visualization, and API integrations',
      '',
      '  © 2026 Stark Industries',
      '  "Just A Rather Very Intelligent System"',
    ];
    return { success: true, output: info.join('\n') };
  }
}
