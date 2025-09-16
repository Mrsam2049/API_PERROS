const obtenerValorInput = () => {
    let inputTexto = document.getElementById("input_raza"); 
    let valor = inputTexto.value;
    peticionApi(valor); 
};

const peticionApi=(raza)=>{
    const baseUrl="https://dog.ceo/api/breed/";
    const endPoint=`${raza}/images`; 
    const url=`${baseUrl}${endPoint}`

    axios.get(url ).
    then(respuesta=>printData(respuesta.data.message))
    .catch(err => console.log(err))

}

const printData=(imagenes)=>{
    let respuesta=document.getElementById("show-info");
    const imageUrl = imagenes[0];
    respuesta.innerHTML=`
            <label>Imagen de un perro de raza:</label>
            <img src="${imageUrl}" alt="Imagen de perro" width="300">
        `;

}