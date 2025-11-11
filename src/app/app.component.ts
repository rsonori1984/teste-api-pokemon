import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
// import "rxjs/add/operator/debounceTime";debounceTime
import { PkmnService } from './services/pkmn.service';

@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  constructor(public httpclient: HttpClient,
    private formBuilder: FormBuilder,
    // private formGroup: FormGroup
    private pkmnService : PkmnService
    ) {}
  urlAPIRick: string = 'https://rickandmortyapi.com/api/character/';
  idCharRick: string = '40';
  urlRick:string = `${this.urlAPIRick}${this.idCharRick}`;
  charRick: any;

  idCharPkmn:string = '1';
  pkmnObj: any;
  value1: string;
  formPkmn: FormGroup;
  searchPkmn: FormControl;
  // urlPkmn:string = `${this.urlAPIPkmn}${this.idCharPkmn}`;
  //https://pokeapi.co/api/v2/pokemon/1
 

  ngOnInit() {
    this.callApiRick();
    // this.callApiPkmn(this.idCharPkmn);
    // this.initFormPkmn()
    this.call2(this.idCharPkmn)
  }

  callApiRick() {
    this.httpclient.get<any>(this.urlRick).subscribe((res) => {
      this.charRick = res;
      // console.warn(this.charRick);
    });
  }

  initFormPkmn(){
    this.searchPkmn = this.formBuilder.control('');
    this.formPkmn = this.formBuilder.group({
      searchPkmn: this.searchPkmn
    });
    // this.searchPkmn.valueChanges
    // .debounceTime(1000)
  //   this.formPkmn = this.formBuilder.group({
  //     nameIdPkmn: ['',]
  //   })
  }

  onPkmnChange(event){
    console.warn("value", event)
    event == "" || event == " " ? event = 1 : event;
    this.call2(event)
  }


  call2(id:string){
    this.pkmnService.getPkmnData(id).subscribe((res) => {
      this.pkmnObj = res;
    })
  }
}
