import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Iuser } from '../interfaces/iuser';
import { lastValueFrom } from 'rxjs';

type IResponse = {
  items: Iuser[];
  meta: any;
  links: any
}

@Injectable({
  providedIn: 'root',
})
export class userdata {
  
  private httpClient = inject(HttpClient)
  private baseUrl: string = "http://peticiones.online/api/users"

  getAllPromises(url: string): Promise<IResponse> {
    const miUrl = (url === "") ? this.baseUrl : url
    return lastValueFrom(this.httpClient.get<IResponse>(miUrl))
  }
  
  getById(_id: string): Promise<Iuser> {
    return lastValueFrom(this.httpClient.get<Iuser>(`${this.baseUrl}/${_id}`))
  }


}