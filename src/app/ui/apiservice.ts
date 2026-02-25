import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
   constructor(private http: HttpClient) { }

  getProduct(){
         return this.http.get("https://699c3934110b5b738cc20e16.mockapi.io/products")

}
getsingleproducts(id:string){
  return this.http.get(`https://699c3934110b5b738cc20e16.mockapi.io/products/${id}`);
}
  
}
