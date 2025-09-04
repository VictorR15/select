import { AsyncPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  input,
  OnInit,
} from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { map, Observable, startWith } from 'rxjs';
@Component({
  selector: 'ngx-ui-selector',
  imports: [
    MatSlideToggleModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    ReactiveFormsModule,
    AsyncPipe,
  ],
  templateUrl: './ui-selector.component.html',
  styleUrl: './ui-selector.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiSelectorComponent implements OnInit {
  myControl = new FormControl('');
  options = input.required<string[]>();
  // options: string[] = [
  //   // Equipo 7
  //   'Naruto Uzumaki',
  //   'Sasuke Uchiha',
  //   'Sakura Haruno',
  //   'Kakashi Hatake',

  //   // Konoha 12
  //   'Shikamaru Nara',
  //   'Ino Yamanaka',
  //   'Choji Akimichi',
  //   'Hinata Hyuga',
  //   'Kiba Inuzuka',
  //   'Shino Aburame',
  //   'Rock Lee',
  //   'Neji Hyuga',
  //   'Tenten',

  //   // Maestros y otros ninjas de Konoha
  //   'Might Guy',
  //   'Asuma Sarutobi',
  //   'Kurenai Yuhi',
  //   'Tsunade',
  //   'Jiraiya',
  //   'Orochimaru',

  //   // Akatsuki
  //   'Itachi Uchiha',
  //   'Kisame Hoshigaki',
  //   'Deidara',
  //   'Sasori',
  //   'Hidan',
  //   'Kakuzu',
  //   'Konan',
  //   'Nagato (Pain)',
  //   'Zetsu',
  //   'Obito Uchiha',

  //   // Otros importantes
  //   'Gaara',
  //   'Temari',
  //   'Kankuro',
  //   'Killer Bee',
  //   'Raikage A',
  //   'Mei Terumi',
  //   'Ohnoki',
  //   'Madara Uchiha',
  //   'Hashirama Senju',
  //   'Tobirama Senju',
  //   'Minato Namikaze',
  //   'Hiruzen Sarutobi',
  // ];
  filteredOptions!: Observable<string[]>;

  ngOnInit() {
    this.filteredOptions = this.myControl.valueChanges.pipe(
      startWith(''),
      map((value) => this._filter(value || ''))
    );
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();

    return this.options().filter((option) =>
      option.toLowerCase().includes(filterValue)
    );
  }
}
