import {
	Editor,
	MarkdownView,
	MarkdownFileInfo,
	Modal,
	Notice,
	Plugin,
} from 'obsidian';
import {
	DEFAULT_SETTINGS,
	ChordsRendererSettings,
	SampleSettingTab,
} from './settings';

// Remember to rename these classes and interfaces!

/**
 * The plugin's entry point. Obsidian creates one instance of this class
 * when the plugin is enabled and calls {@link ChordsRendererPlugin.onload}.
 */
export default class ChordsRendererPlugin extends Plugin {
	/** The current settings, loaded in {@link ChordsRendererPlugin.onload}. */
	settings!: ChordsRendererSettings;

	/**
	 * Called when the plugin is enabled. Register commands, views and
	 * event handlers here, so Obsidian can remove them when the plugin
	 * is disabled.
	 */
	async onload() {
		await this.loadSettings();

		// This creates an icon in the left ribbon.
		this.addRibbonIcon('music', 'Chords', (_evt: MouseEvent) => {
			// Called when the user clicks the icon.
			new Notice('TODO');
		});
		
		// register the parser for the Chords block
		this.registerMarkdownCodeBlockProcessor('Chords', (source, el, ctx) => {

			var sections = source.split("\n");
			for (let s of sections) {
				if (!s.trim()) continue; // skip empty lines

				const sectionRow = el.createDiv({ cls: 'chords-section' });
				const bars = s.split('|');

				// Section label (e.g., "A:")
				const label = sectionRow.createDiv({ cls: 'chords-section-label' });
				
				label.setText(bars[0]?.trim() ?? '');

				// Grid container that holds the bars for this section
				const barsGrid = sectionRow.createDiv({ cls: 'chords-grid' });

				for (let b of bars.slice(1)) {
					if (!b.trim()) continue; // ignore empty string after the last '|'

					const bar = barsGrid.createDiv({ cls: 'chords-block' });
					var chords = b.split(" ");
					for (let c of chords.slice(1)){
						if(!c.trim()) continue;
						if(c.match("[1-9]+\/[1-9]+")){
							const [top, bottom] = c.split("/");
							const time_sig = bar.createDiv({cls: 'time_sig'});
							time_sig.createSpan({text: top})
							time_sig.createSpan({text: bottom})
						}
						else{
							const chord = bar.createDiv({cls: 'chord'});
							chord.setText(c);
						}
					}

				}
			}

		});	
	}

	/**
	 * Called when the plugin is disabled. Anything registered with the
	 * `register*` helpers is cleaned up automatically.
	 */
	onunload() {}

	/**
	 * Loads the saved settings, filling in a default for every value that
	 * has not been saved yet.
	 */
	async loadSettings() {
		this.settings = Object.assign(
			{},
			DEFAULT_SETTINGS,
			(await this.loadData()) as Partial<ChordsRendererSettings>,
		);
	}

	/** Saves the current settings to the plugin's `data.json`. */
	async saveSettings() {
		await this.saveData(this.settings);
	}
}

/** A modal that shows a short message, opened by the sample commands. */
class SampleModal extends Modal {
	onOpen() {
		const { contentEl } = this;
		contentEl.setText('Woah!');
	}

	onClose() {
		const { contentEl } = this;
		contentEl.empty();
	}
}
