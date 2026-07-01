import { Injectable } from '@angular/core';
import { Iproduct, Ires } from '../models/Iproduct.';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor() { }
  prodArr: Array<Iproduct> = [
    {
      pid: 'P107',
      pname: 'Canon EOS R50 Camera',
      pprice: 74999,
      pstatus: 'Available',
      canReturn: 1,
      pdescription: 'Mirrorless camera with 24.2MP sensor and 4K video recording.',
      pimage: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32'
    },
    {
      pid: 'P108',
      pname: 'PlayStation 5 Slim',
      pprice: 54999,
      pstatus: 'Out of Stock',
      canReturn: 0,
      pdescription: 'Next-generation gaming console with lightning-fast SSD and immersive gameplay.',
      pimage: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db'
    },

    {
      pid: 'P110',
      pname: 'Amazon Kindle Paperwhite',
      pprice: 14999,
      pstatus: 'Booked',
      canReturn: 1,
      pdescription: 'Waterproof e-reader with glare-free display and adjustable warm light.',
      pimage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794'
    },
    {
      pid: 'P109',
      pname: 'Nike Air Max 270',
      pprice: 11999,
      pstatus: 'Available',
      canReturn: 1,
      pdescription: 'Comfortable lifestyle sneakers with Max Air cushioning.',
      pimage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff'
    },
    {
      pid: 'P106',
      pname: 'LG OLED Smart TV 55"',
      pprice: 89999,
      pstatus: 'Available',
      canReturn: 1,
      pdescription: '55-inch 4K OLED Smart TV with Dolby Vision and Dolby Atmos.',
      pimage: 'https://images.unsplash.com/photo-1593784991095-a205069470b6'
    },

    {
      pid: 'P111',
      pname: 'HP LaserJet Pro Printer',
      pprice: 18999,
      pstatus: 'Available',
      canReturn: 1,
      pdescription: 'High-speed monochrome laser printer for home and office use.',
      pimage: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6'
    },
    {
      pid: 'P112',
      pname: 'JBL Flip 6 Bluetooth Speaker',
      pprice: 9999,
      pstatus: 'Available',
      canReturn: 1,
      pdescription: 'Portable waterproof Bluetooth speaker with powerful bass.',
      pimage: 'https://images.unsplash.com/photo-1589003077984-894e133dabab'
    },
    {
      pid: 'P101',
      pname: 'Apple iPhone 16 Pro',
      pprice: 129999,
      pstatus: 'Available',
      canReturn: 1,
      pdescription: 'Apple iPhone 16 Pro with A18 Pro chip, 256GB storage, and advanced triple camera system.',
      pimage: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9'
    },
    {
      pid: 'P102',
      pname: 'Samsung Galaxy S25 Ultra',
      pprice: 119999,
      pstatus: 'Out of Stock',
      canReturn: 1,
      pdescription: 'Samsung flagship smartphone with S Pen, AI features, and 200MP camera.',
      pimage: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97'
    },
    {
      pid: 'P103',
      pname: 'Dell XPS 15 Laptop',
      pprice: 189999,
      pstatus: 'Available',
      canReturn: 1,
      pdescription: '15-inch premium laptop powered by Intel Core Ultra processor with OLED display.',
      pimage: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853'
    },
    {
      pid: 'P104',
      pname: 'Sony WH-1000XM5',
      pprice: 29999,
      pstatus: 'Available',
      canReturn: 1,
      pdescription: 'Wireless noise-cancelling headphones with exceptional sound quality.',
      pimage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e'
    },
    {
      pid: 'P105',
      pname: 'Apple Watch Series 10',
      pprice: 49999,
      pstatus: 'Booked',
      canReturn: 0,
      pdescription: 'Advanced smartwatch with fitness tracking, ECG, and blood oxygen monitoring.',
      pimage: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30'
    },

  ];
  fetchproducts(): Observable<Iproduct[]> {
    return of(this.prodArr)
  }
  fetchproductsById(id: string): Observable<Iproduct> {
    let productobj = this.prodArr.find(p => p.pid === id)!
    return of(productobj)
  }
  createProduct(newObj: Iproduct): Observable<Ires<Iproduct>> {
    this.prodArr.push(newObj)
    return of({
      msg: `The New Product With Id ${newObj.pid} is created successfully...!!`,
      data: newObj
    })

  }
  onUpdateProduct(UpdatedObj: Iproduct): Observable<Ires<Iproduct>> {
    let GETINDEX = this.prodArr.findIndex(p => p.pid === UpdatedObj.pid)
    this.prodArr[GETINDEX] = UpdatedObj
    return of({
      msg: `The New Product with Id ${UpdatedObj.pid} is Updated Successfully...!!!`,
      data: UpdatedObj
    })
  }


  removeProduct(removeId: string) {
    let GETINDEX = this.prodArr.findIndex(p => p.pid === removeId)
    let arr = this.prodArr.splice(GETINDEX, 1)
    return of({
      msg: `The new Product with Id ${removeId}is removed Successfully...!!!`,
      data: arr[0]
    })
  }



}
