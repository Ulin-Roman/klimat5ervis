(function(){
function restore(scope){
  scope.querySelectorAll('template[data-ksf-votes]').forEach(function(master){
    var pending=master.previousElementSibling, row=master.content.firstElementChild, score=master.content.querySelector('.ks-pdp-review-score');
    if(!row||!pending||!pending.matches('template[data-er-deferred]'))return;
    pending.content.querySelectorAll('span[data-ksf-vote]').forEach(function(marker){
      var id=marker.dataset.ksfVote;
      if(!/^[a-zA-Z0-9_-]{1,100}$/.test(id))return;
      var copy=row.cloneNode(true);
      copy.querySelectorAll('[data-er-review-helpful]').forEach(function(button){button.dataset.erReviewHelpful=id;});
      if(score&&marker.dataset.ksfStars==='5')marker.replaceWith(score.cloneNode(true),copy);
      else marker.replaceWith(copy);
    });
    master.remove();
  });
}
restore(document);
document.addEventListener('ks-review-scope-mounted',function(e){
  if(e.detail&&e.detail.panel&&e.detail.panel.querySelectorAll)restore(e.detail.panel);
},true);
}());