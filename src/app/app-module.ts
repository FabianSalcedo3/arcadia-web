import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

import { App } from './app';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { ProblemComponent } from './components/problem/problem.component';
import { SolutionComponent } from './components/solution/solution.component';
import { ChannelsComponent } from './components/channels/channels.component';
import { ServicesComponent } from './components/services/services.component';
import { IntegrationComponent } from './components/integration/integration.component';
import { AnalyticsComponent } from './components/analytics/analytics.component';
import { PricingComponent } from './components/pricing/pricing.component';
import { CaseStudiesComponent } from './components/case-studies/case-studies.component';
import { SecurityComponent } from './components/security/security.component';
import { FaqComponent } from './components/faq/faq.component';
import { ContactComponent } from './components/contact/contact.component';

@NgModule({
  declarations: [
    App,
    NavbarComponent,
    HeroComponent,
    ProblemComponent,
    SolutionComponent,
    ChannelsComponent,
    ServicesComponent,
    IntegrationComponent,
    AnalyticsComponent,
    PricingComponent,
    CaseStudiesComponent,
    SecurityComponent,
    FaqComponent,
    ContactComponent,
  ],
  imports: [
    BrowserModule,
    CommonModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
  ],
  bootstrap: [App]
})
export class AppModule {}
