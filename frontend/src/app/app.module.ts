import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/partials/header/header.component';
import { HomeComponent } from './components/pages/home/home.component';
import { RatingModule } from 'primeng/rating';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { SearchComponent } from './components/partials/search/search.component';
import { TagComponent } from './components/partials/tag/tag.component';
import { FoodPageComponent } from './components/pages/food-page/food-page.component';
import { CartPageComponent } from './components/pages/cart-page/cart-page.component';
import { TitleComponent } from './components/partials/title/title.component';
import { NotFoundComponent } from './components/partials/not-found/not-found.component';
import { LoginPageComponent } from './components/pages/login-page/login-page.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'; 
import { ToastrModule } from 'ngx-toastr';
import { timeout } from 'rxjs';
import { InputContainerComponent } from './components/partials/input-container/input-container.component';
import { InputValidatorsComponent } from './components/partials/input-validators/input-validators.component';
import { TextInputComponent } from './components/partials/text-input/text-input.component';
import { DefaultButtonComponent } from './components/partials/default-button/default-button.component';
import { SignUpComponent } from './components/pages/sign-up/sign-up.component';
import { RegisterComponent } from './components/pages/register/register.component';
import { AuthInterceptor } from './shared/Interceptor/auth.interceptor';
import { LoadingComponent } from './components/partials/loading/loading.component';
import { CheckoutComponent } from './components/pages/checkout/checkout.component';
import { OrderItemsComponent } from './components/partials/order-items/order-items.component';
import { MapComponent } from './components/partials/map/map.component';
import { PaymentComponent } from './components/pages/payment/payment.component';
import { PaypalButtonComponent } from './components/partials/paypal-button/paypal-button.component';



@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HomeComponent,
    SearchComponent,
    TagComponent,
    FoodPageComponent,
    CartPageComponent,
    TitleComponent,
    NotFoundComponent,
    LoginPageComponent,
    InputContainerComponent,
    InputValidatorsComponent,
    TextInputComponent,
    DefaultButtonComponent,
    SignUpComponent,
    RegisterComponent,
    LoadingComponent,
    CheckoutComponent,
    OrderItemsComponent,
    MapComponent,
    PaymentComponent,
    PaypalButtonComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    ToastrModule.forRoot({
      timeOut:3000,
      positionClass:'toast-bottom-right',
      newestOnTop:false
    }
    ),
    AppRoutingModule,
    FormsModule,
    RatingModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [
    {
      provide:HTTP_INTERCEPTORS,
      useClass:AuthInterceptor,
      multi:true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
