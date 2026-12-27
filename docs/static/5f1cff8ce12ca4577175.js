$(document).ready(function(){

// Выделяем первый цвет на всех товарах
if ( $('.prod_color_act').length === 0) {
$('.button_color:first').addClass('prod_color_act');
}
// Выделяем первый размер
$('.prod_size:first input.group__field').attr("checked", "checked");

// Меняем цену (берем цену цвета) 
if ( $('.button_color').length > 0 ) {
$('.product-card__price').html('<ins><strong>' + $('.button_color:first').attr('data-price') + '</strong> руб.</ins><del>' + $('.button_color:first').attr('data-price-discount') + '</del>');
}

// Если изменили цвет
$('.prod_color').click(function(){
$('.prod_color').removeClass('prod_color_act');
$(this).addClass('prod_color_act');
// Меняем цену (берем цену цвета)
$('.product-card__price').html('<ins><strong>' + $(this).attr('data-price') + '</strong> руб.</ins><del>' + $(this).attr('data-price-discount') + '</del>');
});

// Если у первого отмеченного цвета есть картинка - делаем замену для главной картинки
if ( $('.prod_color_act').find('img').attr('data-img') ) {
let previd = '#oop' + $('.prod_color_act').find('img').attr('data-id');
var listItem = $('div.gallery div.gallery__item img'+previd);
// Выделяем нужную превью в каруселе
$('.gallery-side').slick('slickGoTo',  $('div.gallery div.gallery__item img').index(listItem));
}


///////////////////////////////////
// Если у товара есть размеры
//////////////////////////////////

if ( $('.prod_size').length > 0 ) {

// выставляем id первого в скрытое поле input и выделяем рамкой
$('.cartitemid').val( $('.prod_size:first>.input_id').val() );
$('.prod_size:first').addClass('prod_size_act');

// Меняем цену (берем цену размера если есть)
$('.product-card__price').html('<ins><strong>' + $('.prod_size:first').attr('data-price') + '</strong> руб.</ins><del>' + $('.prod_size:first').attr('data-price-discount') + '</del>');


// если изменили размер
$('.prod_size').click(function(){

// выставляем id выбранного размера в скрытое поле input и выделяем рамкой
$('.prod_size').removeClass('prod_size_act');
$('.cartitemid').val(  $(this).find('.input_id').val() );
$(this).addClass('prod_size_act');

// Меняем цену (берем цену размера если есть)
$('.product-card__price').html('<ins><strong>' + $(this).attr('data-price') + '</strong> руб.</ins><del>' + $(this).attr('data-price-discount') + '</del>');

});

} else if ( $('.prod_color').length > 0 ) {  
// если размеры не указаны
// Устанавливаем в input id товара  с цветом по умолчанию
$('.cartitemid').val( $('.prod_color_act').find('.input_id').val());
}
});