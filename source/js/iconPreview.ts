class IconPreview implements iconPreviewInterface {
    constructor(
        private previewElement: HTMLElement,
        private hiddenInput: HTMLInputElement,
        private clearButton: HTMLElement,
        private noIconText: HTMLElement
     ) {}

    init(): void {
        this.updatePreview(this.hiddenInput.value);

        this.hiddenInput.addEventListener('change', () => {
            this.updatePreview(this.hiddenInput.value);
        });

        this.clearButton.addEventListener('click', () => {
            this.hiddenInput.value = '';
            this.updatePreview(null);
        });
    }

    private updatePreview(iconName: string|null): void {
        if (!iconName) {
            this.previewElement.replaceChildren();
            this.noIconText.style.display = 'block';
            this.clearButton.style.display = 'none';
            return;
        }

        this.clearButton.style.display = 'flex';
        this.noIconText.style.display = 'none';
        this.previewElement.replaceChildren(...this.getElements(iconName));
    }

    private getElements(iconName: string): HTMLElement[] {
        const icon = document.createElement('span');
        icon.className = 'acf-icon-field__preview-icon material-symbols material-symbols-rounded material-symbols-sharp material-symbols-outlined';
        icon.textContent = iconName;

        const name = document.createElement('span');
        name.className = 'acf-icon-field__preview-icon-name';
        name.textContent = iconName;

        return [icon, name];
    }
}

export default IconPreview;