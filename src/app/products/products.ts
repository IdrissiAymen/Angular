import {Component, OnInit} from '@angular/core';
import {NgForOf, NgIf} from '@angular/common';
import {ProductService} from '../services/product';

@Component({
  selector: 'app-products',
  imports: [
  ],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  products! : Array<any> ;
  constructor(private productService : ProductService){
  }
  ngOnInit(): void{
    this.getAllProducts();
  }
  getAllProducts(){
    this.products = this.productService.getAllProducts();
  }
  handleDelete(product: any) {
    let v = confirm('êtes vous sur de vouloir supprimer?');
    if(v==true){
      this.productService.deleteProduct(product);
      this.getAllProducts();
    }
  }


  }

