import { stubString } from "lodash-es";

let _1211020 = {
    print: async (that, reportInfo, p_search)  => {
        // let selectedEmps = selecteds ? selecteds.join(',') : '';
        let p_param = p_search;
        let p_tco_company_pk = [p_search[0]];
        let excel = [];
       // let p_month = p_search[13];
        let report_no = reportInfo["CODE"];
        let report_path = reportInfo.REPORT_PATH;
        let report_extension = reportInfo.EXTENSION;
        let report_name = `${reportInfo.NAME}.${reportInfo.EXTENSION}`;
        // let reportHeader = {};
        // reportHeader = {
        //     P_MONTH:'2022'
        //   };
       
      

        switch (report_no) {
            case "01": {
                

                let exceljs =  require("@/plugins/exceljs.js");
                                  if(!!exceljs) {
                                      exceljs = exceljs.default;
                                  }
                await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);

                 // working of weekday
                const dso = {
                                        type: 'list',
                                        selpro: 'HR_RPT_1211020_DAILY',
                                        para: [...p_search]
                                    };
                let _datas = await that._dsoCall(dso, 'select', false);


                // annual leave - absence_type = 01
                 const dso01 = {
                  type: 'list',
                  selpro: 'HR_RPT_1211020_DAILY_01',
                  para: [...p_search]
                };
                let _datas01 = await that._dsoCall(dso01, 'select', false);
                let l_anual = _datas01.length ==0 ? 1 : _datas01.length

                 // work from home - absence_type = 23
                 const dso23 = {
                  type: 'list',
                  selpro: 'HR_RPT_1211020_DAILY_23',
                  para: [...p_search]
                };
                let _datas23 = await that._dsoCall(dso23, 'select', false);
                let l_wfh = _datas23.length ==0 ? 1 : _datas23.length


                // business trip - absence_type =18
                   const dso18 = {
                     type: 'list',
                     selpro: 'HR_RPT_1211020_DAILY_18',
                     para: [...p_search]
                   };
                   let _datas18 = await that._dsoCall(dso18, 'select', false);
                   let l_business = _datas18.length ==0 ? 1 : _datas18.length
                   

                let dsoComp = {type: 'grid', selpro: 'HR_RPT_1211020_COMPANY_INFO', para: [ that.user.TCO_COMPANY_PK, that.selectedDate] };
                let dataComp = await that._dsoCall(dsoComp, 'select', false);
                                    
               // let reportHeader = [];
                let startRow = 8;

                let _worksheet = exceljs.worksheet();
                exceljs.setWorksheet("Sheet1"); 
                

                let header = { ...dataComp[0]};
                exceljs.insertRange(that, "A1:G6",header );   

                 let groupMaster = Array.from( new Set(   Array.from( _datas, x => x["DIV_NM"] ) ) );
                 let groupDetail = Array.from( new Set(   Array.from( _datas, x => x["POS_NAME"] ) ) );
                   
                if(_datas.length > 0){
                      for(let i = 1; i <= _datas.length +groupMaster.length +1 + l_business + l_anual + l_wfh ; i++) {  
                          if(i > 0){
                              exceljs.copyRow(startRow + i, startRow, 'c');
                          }
                     }
                }

                 _worksheet.spliceRows(startRow, 1);

                  let sumTotal={};
                  let rowIdx = startRow;

                 // Set DATA
                 // working of weekday
                 for (let i = 0; i < groupMaster.length; i++) {

                    //     /////////////////detail
                    let data_Division = _datas.filter( q => q["DIV_NM"] == groupMaster[i]);  
                    let data_Dept = Array.from( new Set(   Array.from( data_Division, x => x["POS_NAME"] ) ) );
                    let sum ={};
                    let tam= rowIdx;

                    for (let o = 0; o < data_Dept.length; o++) {
                         let dept_data = data_Division.filter( q => q["POS_NAME"] == data_Dept[o]);
                         
                         for (let index = 0; index < dept_data.length; index++) {
                              let _DetailData = dept_data[index];
                              // Set cell
                              for(let _j = 1; _j <= 6; _j++ ) {
                                let _cell = exceljs.getCellByIndex(this, rowIdx, _j);
                                if(_cell.value != "" && _cell.value !=null && isNaN(_cell.value)) {
                                  try {

                                     if(!sum.hasOwnProperty(_cell.value)) {
                                        sum[_cell.value] = 0;
                                    }
                                    if(!sumTotal.hasOwnProperty(_cell.value)) {
                                        sumTotal[_cell.value] = 0;
                                    }
                                    sum[_cell.value]+=_DetailData[`${_cell.value}`];
                                    sumTotal[_cell.value]+=_DetailData[`${_cell.value}`];
                                    _cell.value = _DetailData[`${_cell.value}`] == 0 ?  '' :_DetailData[`${_cell.value}`] ;

                                  } catch(e) {
                                    console.log(e.message);
                                  }
                                }
                            }
                             rowIdx++;   
                         }  
                     }

                    
                      let row_Division_Sum = _worksheet.getRow(rowIdx);
                      let _cells=exceljs.getCells(that,rowIdx,2,6);
                      exceljs.addStyles (that,'cell',_cells, {
                                                    fill: {
                                                        type: 'pattern',
                                                        pattern:'solid',
                                                        fgColor:{ argb:'DDDDDD'}
                                                    }
                                                    
                                 });

                        row_Division_Sum.getCell(3).alignment = { horizontal: 'right' };
                        row_Division_Sum.alignment = { horizontal: 'right' };
                        row_Division_Sum.font = {  bold: true,  name:'Times New Roman',size: 15};                
                        row_Division_Sum.getCell(3).value = "Sub-total";
                        for(let _j = 4; _j <= 6; _j++ ) {
                            let _cell = exceljs.getCellByIndex(this, rowIdx, _j);
                            
                            try {
                                _cell.value = sum[`${_cell.value}`] == 0 ?  '' :sum[`${_cell.value}`]  ;

                            } catch(e) {
                                console.log(e.message);
                            }
                        }

                       _worksheet.mergeCells(tam,2,rowIdx,2);
                        rowIdx++;
                    }
                    
                    let row_Total = _worksheet.getRow(rowIdx);
                    _worksheet.mergeCells(rowIdx,2,rowIdx,3);  
                    row_Total.font = { name:'Times New Roman',size: 15, bold: true}; 
                    row_Total.alignment = { horizontal: 'right' };
                    row_Total.getCell(2).value = " TOTAL " ;   
                   
                    for(let _j = 4; _j <= 6; _j++ ) {
                                let _cell = exceljs.getCellByIndex(this, rowIdx, _j);
                                try {
                                    _cell.value = sumTotal[`${_cell.value}`];
                                } catch(e) {
                                    console.log(e.message);
                                }
                    }

                    let row = _worksheet.getRow(startRow);
                    _worksheet.mergeCells(startRow,1,rowIdx,1);
                    row.getCell(1).value = "Working of weekday" ;  

                     /////////////ket thuc working of weekday//////////

                    // annual leave - absence_type =01
                    rowIdx ++;
                    let start_row_annual = rowIdx;
                    let groupAnnual = Array.from( new Set(   Array.from( _datas01, x => x["FULL_NAME"] ) ) );
                    console.log("groupAnnual",groupAnnual);
                    console.log("start_row_annual",start_row_annual);

                    if(_datas01.length > 0){
                          for (let i = 0; i < groupAnnual.length; i++) {
                            let row_Annual = _worksheet.getRow(rowIdx);
                            console.log("row_Annual",row_Annual.getCell(3));
                            row_Annual.getCell(3).value = groupAnnual[i] ; 
                            
                            for(let _j = 4; _j <= 6; _j++ ) {
                              row_Annual.getCell(_j).value = '' ; 
                            }

                            rowIdx++;
                            
                          }
                          rowIdx--;
                          let row_name = _worksheet.getRow(start_row_annual);
                          _worksheet.mergeCells(start_row_annual,2,rowIdx,2);
                          row_name.getCell(2).value = 'NAME' ;  
                          _worksheet.mergeCells(start_row_annual,1,rowIdx,1);
                          row_name.getCell(1).value = 'Annual leave' ; 

                    }
                    else{
                            let row_name = _worksheet.getRow(start_row_annual);
                            row_name.getCell(2).value = 'NAME' ;  
                            row_name.getCell(1).value = 'Annual leave' ; 

                            for(let _j = 3; _j <= 6; _j++ ) {
                              row_name.getCell(_j).value = '' ; 
                            }   
                    }    // ket thuc --- annual leave - absence_type =01

                    ///////////////////////////////////////////////////////////////////////////

                     // work from home - absence_type =23
                     rowIdx ++;
                     let start_row_wfh = rowIdx;
                     let groupWFH = Array.from( new Set(   Array.from( _datas23, x => x["FULL_NAME"] ) ) );
                     console.log("groupWFH",groupWFH);
                     console.log("start_row_wfh",start_row_wfh);
 
                     if(_datas23.length > 0){
                           for (let i = 0; i < groupWFH.length; i++) {
                             let row_wfh = _worksheet.getRow(rowIdx);
                             console.log("row_wfh",row_wfh.getCell(3));
                             row_wfh.getCell(3).value = groupWFH[i] ; 
                             
                             for(let _j = 4; _j <= 6; _j++ ) {
                              row_wfh.getCell(_j).value = '' ; 
                             }
 
                             rowIdx++;
                             
                           }
                           rowIdx--;
                           let row_name = _worksheet.getRow(start_row_wfh);
                           _worksheet.mergeCells(start_row_wfh,2,rowIdx,2);
                           row_name.getCell(2).value = 'NAME' ;  
                           _worksheet.mergeCells(start_row_wfh,1,rowIdx,1);
                           row_name.getCell(1).value = 'Work from home' ; 
 
                     }
                     else{
                             let row_name = _worksheet.getRow(start_row_wfh);
                             row_name.getCell(2).value = 'NAME' ;  
                             row_name.getCell(1).value = 'Work from home' ; 
 
                             for(let _j = 3; _j <= 6; _j++ ) {
                               row_name.getCell(_j).value = '' ; 
                             }   
                     }    // ket thuc --- work from home - absence_type =23

                    ///////////////////////////////////////////////////////////////////////////

                    // business trip - absence_type =18

                    rowIdx ++;
                    let start_row_bus = rowIdx ;
                    let groupBusiness = Array.from( new Set(   Array.from( _datas18, x => x["FULL_NAME"] ) ) );
                    console.log("groupBusiness",groupBusiness);
                    console.log("start_row_bus",start_row_bus);


                    if(_datas18.length > 0){
                          for (let i = 0; i < groupBusiness.length; i++) {
                            let row_Business = _worksheet.getRow(rowIdx);
                            console.log("row_Business",row_Business.getCell(3));
                            row_Business.getCell(3).value = groupBusiness[i] ; 
                            
                            for(let _j = 4; _j <= 6; _j++ ) {
                              row_Business.getCell(_j).value = '' ; 
                            }

                            rowIdx++;
                            
                          }
                          rowIdx--;
                          let row_name = _worksheet.getRow(start_row_bus);
                          _worksheet.mergeCells(start_row_bus,2,rowIdx,2);
                          row_name.getCell(2).value = 'NAME' ;  
                          _worksheet.mergeCells(start_row_bus,1,rowIdx,1);
                          row_name.getCell(1).value = 'Business trip' ; 

                         
                    }
                    else{
                            let row_name = _worksheet.getRow(start_row_bus);
                            row_name.getCell(2).value = 'NAME' ;  
                            row_name.getCell(1).value = 'Business trip' ; 

                            for(let _j = 3; _j <= 6; _j++ ) {
                              row_name.getCell(_j).value = '' ; 
                            }
                    }    // ket thuc --- business trip - absence_type =18
                 
                  



              
                    exceljs.dowloadWorkbook(that, reportInfo.NAME + ".xlsx");  
            break;
            }   

          }
//////////////////////////////////////////////////////////////////

    }
};
export default _1211020;