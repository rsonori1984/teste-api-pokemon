import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';  

import { AppComponent } from './app.component';
import { HelloComponent } from './hello.component';
import { HttpClientModule } from '@angular/common/http';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
// import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TabViewModule } from 'primeng/tabview';
import { SplitterModule } from 'primeng/splitter';
// import { FloatLabelModule } from 'primeng/floatlabel';
import {InputTextModule} from 'primeng/inputtext';
import { PkmnService } from './services/pkmn.service';

@NgModule({
  imports: [
    BrowserModule, 
    FormsModule, 
    HttpClientModule,
    BrowserAnimationsModule, 
    // ButtonModule,
    CardModule,
    TabViewModule,
    SplitterModule,
    // FloatLabelModule
    InputTextModule,
    // FormBuilder, FormControl, FormGroup 
],
  declarations: [AppComponent, HelloComponent],
  bootstrap: [AppComponent],
  providers: [
    FormBuilder,
    PkmnService
  ]
})
export class AppModule {}