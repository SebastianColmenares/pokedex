import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, LoadingController, IonGrid, IonRow, IonCol,
  IonImg, IonText, IonCard, IonCardContent, IonInfiniteScroll, IonInfiniteScrollContent, InfiniteScrollCustomEvent
} from '@ionic/angular/standalone';
import { IPokemon } from 'src/app/interfaces/ipokemon';
import { SPokemon } from 'src/app/services/spokemon';

@Component({
  selector: 'app-list-pokemons',
  templateUrl: './list-pokemons.page.html',
  styleUrls: ['./list-pokemons.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonImg, IonText, IonCard, IonCardContent, IonInfiniteScroll, IonInfiniteScrollContent]
})
export class ListPokemonsPage {

  private pokemonService: SPokemon = inject(SPokemon);

  private loadingCtroller: LoadingController = inject(LoadingController);

  private router: Router = inject(Router)

  pokemons: IPokemon[] = [];


  constructor() { }


  ionViewWillEnter(){
    this.getMorePokemons();
  }

  async getMorePokemons(event?: InfiniteScrollCustomEvent){

    const promisePokemons = this.pokemonService.getPokemons();

    if(promisePokemons){
      let loading:any;
      if(!event){
        
        loading = await this.loadingCtroller.create({
          message: 'Cargando...',
        });
        loading.present();
      }

      promisePokemons.then( ( pokemons: IPokemon[] ) => {
        this.pokemons = this.pokemons.concat(pokemons);
      })
      .catch( ( error ) => console.log(error) )
      .finally(()=>{
        loading?.dismiss();
        event?.target.complete();
      });

    }
    else{
      event?.target.complete();
    }
  }

  goToPage(pokemon: IPokemon){
    console.log("Aqui entra");
    this.router.navigate(['detail-pokemon',pokemon.id]);
  }

}

