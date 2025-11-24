import { AfterViewInit, Component } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-redirect-page',
  imports: [RouterLink],
  templateUrl: './redirect-page.html',
  styleUrl: './redirect-page.css',
})
export class RedirectPage implements AfterViewInit {
ngAfterViewInit() {
  const video = document.querySelector('.video-bg') as HTMLVideoElement;
  if (video) {
    video.muted = true;
    video.play().catch(() => {
      console.warn("Autoplay blocked, retrying");
      setTimeout(() => video.play(), 500);
    });
  }
}

}
