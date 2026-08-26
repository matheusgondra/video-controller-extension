class Logger {
    private readonly name = "[VideoControllerExtension]";

    info(msg: string, ...args: any[]): void {
        console.info(`${this.name} ${msg}`, ...args);
    }

    warn(msg: string, ...args: any[]): void {
        console.warn(`${this.name} ${msg}`, ...args);
    }

    error(msg: string, ...args: any[]): void {
        console.error(`${this.name} ${msg}`, ...args);
    }
}

export const logger = new Logger();