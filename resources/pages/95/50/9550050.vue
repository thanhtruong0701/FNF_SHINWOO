<template>
  <v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense align="start" justify="space-between">
      <!-- Left Side -->
      <v-col lg="4" cols="12">
        <v-card outlined tile>
          <v-container fluid class="pt-1 pb-0">
            <!-- Search Bar -->
            <v-row dense align="center" justify="space-between" id="leftSearchPanel">
              <!-- Company -->
              <v-col cols="12" class="pt-2">
                <div class="d-flex justify-space-between">
                  <v-text-field clearable dense hide-details :label="$t('mold_item')" v-model="txt_mold_item" @keypress.enter="On_Click('GRD_LEFT')"></v-text-field>
                  <div class="mx-2"></div>
                  <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="On_Click('GRD_LEFT')" />
                </div>
              </v-col>
            
              <!-- Consignor -->
              <v-col cols="12" class="pt-2">
                <v-text-field clearable dense hide-details :label="$t('prod_item')" v-model="txt_prod_item" @keypress.enter="On_Click('GRD_LEFT')"></v-text-field>
              </v-col>
             
            </v-row>
            <!-- Data Table -->
            <v-row dense align="center" justify="space-between">
              <v-col cols="12" class="px-0 pt-0">
                <DataGridView 
                  ref="dataGridLeft" 
                  :header="[  {  dataField: 'MOLD_ITEM_CODE',     caption: this.$t('mold_item_code') , allowEditing: false },
                              {  dataField: 'MOLD_ITEM_NAME',     caption: this.$t('mold_item_name') , allowEditing: false },
                              {  dataField: 'PROD_ITEM_CODE',     caption: this.$t('prod_item_code') , allowEditing: false },
                              {  dataField: 'PROD_ITEM_NAME',     caption: this.$t('prod_item_name') , allowEditing: false }
                              

                           ]"
                  sel_procedure="LG_SEL_9550050_1_NOCACHE" 
                  :filter_paras="[this.txt_mold_item, this.txt_prod_item ]" 
                  :max_height="limitHeightLeft-140" 
                  select_mode="Single"
                  @onRowPrepared="onRowPrepared_0"
                  @cellClick="onCellClickGrdSearch"
                  @is_process="isProcessing = $event"
                />
              </v-col>
            </v-row>
          </v-container>
        </v-card>
      </v-col>
      <!-- Right Side -->
      <v-col lg="8" cols="12">
        <v-card outlined tile class="w-100" :min-height="limitHeightRight" :max-height="limitHeightRight" style="overflow-y: auto;">
         
          <div class="d-flex flex-column justify-space-between">
           
            <!-- Tabs & Tab Contents -->
            <div>
                   <DataGridView 
                    ref="dataGridSummary" 
                    :header="headers" 
                    :gridexpandAll="true"
                    sel_procedure="LG_SEL_9550050_2_NOCACHE" 
                    :filter_paras="[this.txt_mold_item_code]" 
                    :max_height="limitHeightRight-100" 
                    @onRowPrepared="onRowPrepared_1"
                    @is_process="isProcessing=$event"
                 
                  />
               
            
            </div>
          </div>
          <div style="display:none">
               <v-row dense align="center" justify="center">
                <v-col cols="12">
                  <DataGridView ref="dataGrid_H" 
                                :header="[  {  dataField: 'MOLD_CODE',  caption: this.$t('mold_code') , allowEditing: false },
                                            {  dataField: 'ORD',        caption: this.$t('ord') , allowEditing: false},
                                         ]"
                                :gridexpandAll="true" 
                                sel_procedure="LG_SEL_9550050_3_NOCACHE" 
                                :filter_paras="[this.txt_mold_item_code]" 
                                 :max_height="limitHeightRight-30" 
                                  @is_process="isProcessing=$event" />
                </v-col>
              </v-row>
            </div>  
        </v-card>
      </v-col>
    </v-row>
      <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
      <alert-dialog ref="alertDialog"></alert-dialog>
    
  </v-container>
</template>

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
    import DynamicDialog        from "@/components/dialog/DynamicDialog";
    import AlertDialog          from "@/components/dialog/AlertDialog";  
    import DatePicker           from '@/components/control/DatePicker';
    import PartnerDialog        from "@/components/dialog/CWPartnerDialog";
import { DxFilterRow } from 'devextreme-vue/data-grid';
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/  

export default 
{
        /*############### DEFAULT #######################*/
            layout: "default",
            middleware: "user",
        /*############### components ####################*/
          components: 
          {    
                AlertDialog, 
                DynamicDialog, 
                DatePicker,
                PartnerDialog,
          },
        /*############### data ####################*/    
          data: () => 
          ({  
                dynamicHeader       : [],
                selectedGroup: null,
                groupList: [],
                txt_part_s:'',
                txt_item_pk:'',
                txt_partcode:'',
                txt_mold_pk:'',
                txt_mold_item:'',
                txt_prod_item:'',
                txt_mold_item_code:'',
                dlg_part_code:false,
                headers: [],

          }),
        /*############### created #######################*/
          created() 
          {    
              //this.selectedCompany = this.user.TCO_COMPANY_PK
              //this.getListCodes() 
              this.headers = [{
                dataField: 'SEQ',
                caption: this.$t('seq'),
                width: 80
              },
              {
                dataField: 'PROD_ITEM_CODE',
                caption: this.$t('part_code'),
                width: 200
              },
              {
                dataField: 'PROD_ITEM_NAME',
                caption: this.$t('part_name'),
                width: 200
              }

            ];
          },
        /*############### watch ######################*/
          watch:
          { 
              
             
          },
        /*############### computed ######################*/
          computed:
          {  
                user() { return this.$store.getters["auth/user"] },
                limitHeight()  { return (this.windowHeight -100)},   
                scroll_height(){ return (this.windowHeight /2)+20} ,
                limitHeightp() { return (this.windowHeight -400)},  
                limitHeight3() { return (this.windowHeight -650)}, 
                
                
                 limitHeightLeft() 
                  {
                    if(this.$vuetify.breakpoint.lgAndUp) { 
                      return (this.formContainerHeight - $("#leftSearchPanel").height()) - 50
                    } else if(this.$vuetify.breakpoint.mdAndDown && !this.$vuetify.breakpoint.xsOnly) { 
                      return ((this.formContainerHeight * 0.5) - $("#leftSearchPanel").height()) - 50
                    } else {
                      return;
                    }
                  },
                  limitHeightRight() {
                    if(this.$vuetify.breakpoint.lgAndUp) { 
                      return this.formContainerHeight - 10
                    } else if(this.$vuetify.breakpoint.mdAndDown && !this.$vuetify.breakpoint.xsOnly) { 
                      return (this.formContainerHeight * 0.5) - 10
                    } else { return; }
                  },
                 
                

          },
        /*############### mounted #######################*/
          mounted() 
          {      
              //this.selectedCompany   = this.user.TCO_COMPANY_PK
             // this.selectedCompany_2 = this.user.TCO_COMPANY_PK
           },  
        /*############### methods #######################*/
          methods: 
          {   
                onScroll () 
                {
                    this.scrollInvoked++;
                },
                
                //-------------------------------------------------------------------
                               
                On_Click(obj)     
                {
                    this.action_dlg = obj;
                    switch(obj)
                    { 
                        
                        case "GRD_LEFT": 
                           this.$refs.dataGridLeft.loadData();
                        break;
                                      
                    }
                }, 
               
                //----------------------------------------------
                onRowPrepared_0(e) 
                {      
                    if(e.rowType === "data") 
                    {
                     
                        e.rowElement.style.fontWeight = "bold"
                       
                   }
                },
                //----------------------------------------------
                onRowPrepared_1(e) 
                {      
                    if(e.rowType === "data") 
                    {
                    
                      /*this.$refs.dataGridSummary.getDataSource;
                      if(e.data.PROD_ITEM_COD == ) 
                      {
                        // console.log('SETTLE_YN' + e.data.SETTLE_YN);
                          e.rowElement.style.background = "YELLOW";
                      }*/
                      
                   }
                },
                //----------------------------------------------
                onCellClickGrdSearch(_event)
                {
                    this.txt_mold_item_code = _event.data.MOLD_ITEM_CODE;
                    this.$refs.dataGridSummary.loadData();
                    this.$refs.dataGrid_H.loadData();
                    setTimeout(() => {  
                    var data_h = this.$refs.dataGrid_H.getDataSource();
                    //  console.log('data_h'+ data_h.length); 
                    var _caption=data_h[0].MOLD_CODE;
                    var _columns=[]
                    if (this.$refs.dataGridSummary.getDataSource().length > 0) {
                        var data = this.$refs.dataGridSummary.getDataSource()[0];
                        /*this.headers =[  {
                                    caption:this.txt_mold_item_code,
                                    alignment: "center",
                                    columns: [                      
                                      {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false,   },
                                      {dataField: 'PROD_ITEM_CODE',caption: this.$t('part_code'), allowEditing: false,  },
                                      {dataField: 'PROD_ITEM_NAME',caption: this.$t('part_name'), allowEditing: false,  },
                                    ],
                                  },
                               ];
                        var obj = {};
                        for (let i= 0; i<data_h.length ;i++)
                        {
                           var _caption = data_h[i].MOLD_CODE;
                           var _dataField_code  = data_h[i].MOLD_CODE+'_CODE';
                           var _dataField_name  = data_h[i].MOLD_CODE+'_NAME_';
                             
                                _caption=_caption;
                                _columns=[]
                                _columns.push({dataField: _dataField_code,caption:this.$t('part_code'), allowEditing: false,})
                                _columns.push({dataField: _dataField_name,caption:this.$t('part_name'), allowEditing: false,})
                                 obj = {
                                      caption: this.$t(_caption),
                                      alignment: "left",
                                      columns: _columns,
                                    };
                                this.headers.push(obj);  
                             

                        }*/
                        this.headers = [
                            {
                              dataField: 'SEQ',
                              caption: this.$t('seq'),
                              width: 80
                            },
                            {
                              dataField: 'PROD_ITEM_CODE',
                              caption: this.$t('part_code'),
                              width: 180
                            },
                            {
                              dataField: 'PART_NAME',
                              caption: this.$t('part_name'),
                              width: 350,
                                fixed: true
                            },
                            
                          ]; 
                        var obj = {};
                      //  console.log(Object.keys(data));
                        for (let index = 3; index < Object.keys(data).length - 2; index++) {
                          var _dataField = Object.keys(data)[index];
                         
                            console.log('_dataField=' + _dataField);
                          obj = {
                            dataField: _dataField,
                            caption: _dataField.split("_")[0],
                            alignment:'center'
                          };
                          
                          this.headers.push(obj);

                        }
                        this.$refs.dataGrid.reRender();
                        this.$refs.dataGridSummary.reRender();
                      }
                    }, 1000);
                }, 

               onPopup(obj)
              {    
                   this.objClick = obj;
                   switch(obj)
                   {        
                        case 'CUSTOMER01':          
                           this.$refs.delitoDialog.dialogIsShow = true;
                        break;      
                   }
              },
              /*-------------------*/
              callBackData(item) 
              {      
                if(item)
                {    
                  if (this.objClick == 'CUSTOMER01')
                  {
                    this.L_TCO_BUSPARTNER_PK = item.PK;
                    this.mstData.consignor = item.PARTNER_ID+" - "+item.PARTNER_NAME;                           
                  }       
                }
             },
            /************************/
            onClearData(obj)
            {    
              switch (obj)
              {
                case 'CUSTOMER01':
                  this.mstData.consignor = "";
                  this.L_TCO_BUSPARTNER_PK = "";        
                break;
              }       
            }, 
            /******************************** */
            searchTab()
            {
              //setTimeout(() => {
                   
                switch(this.pop_tab_idx)
                {
                    case 0:
                       this.$refs.dataGridSummary.loadData(); 
                    break;
                    case 1:
                         this.$refs.dataGridStockDetail.loadData(); 
                    break;
                    case 2:
                         this.$refs.dataGridStockSummay.loadData(); 
                    break;
                    case 3:
                       this.$refs.dataGridInOutCharge.loadData();
                     break;
                    case 4:
                       this.$refs.dataGridServiceItemDetail.loadData(); 
                    break; 
                    case 5:
                       this.$refs.GRD_SYNC_COMPARE.loadData(); 
                    break;     
                                  
                }   
                //}, 500); 
            },
            /* REPORT PDF*/
            async onReportPDF(PK, TCO_COMPANY_PK) {
                var param = [
                {
                  P_RPT_ID: "rptCS50030_1",
                  P_RPT_URL: "report/CS/50",
                  P_RPT_FILE: "rpt_CS50030_Billing_1",
                  P_M_PK: PK,
                  P_COMPANY: TCO_COMPANY_PK,
                  P_FILE_TYPE: ".pdf",
                  P_SECOND_DB_YN :this.SECOND_DB_YN,

                },
              ];
              
               var file_nm =  "rpt_CS50030_Billing_1" + this.user.USER_ID  + ".pdf";
             
              var url_path =  "/report/" + "rptCS50030_1"+ "/" + "rpt_CS50030_Billing_1";
              
              try {
                const result = await this.$axios.$get(url_path, {
                  responseType: "blob",
                  params: { para: param },
                });
                this._ExcelSaveAs(result, file_nm);
              } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
              }
            },
           /* End PDF */

            /* REPORT excel*/
            async onReportExcel(PK, TCO_COMPANY_PK) {
          
              var param = [
                {
                  P_RPT_ID: "rptCS50030_1",
                  P_RPT_URL: "report/CS/50",
                  P_RPT_FILE: "rpt_CS50030_Billing_1",
                  P_M_PK: PK,
                  P_COMPANY: TCO_COMPANY_PK,
                  P_FILE_TYPE: ".xlsx",
                  P_SECOND_DB_YN :this.SECOND_DB_YN,

                },
              ];
              
              var file_nm =  "rpt_CS50030_Billing_1" + this.user.USER_ID  + ".xlsx";
             
              var url_path =  "/report/" + "rptCS50030_1"+ "/" + "rpt_CS50030_Billing_1";
            
              try {
                const result = await this.$axios.$get(url_path, {
                  responseType: "blob",
                  params: { para: param },
                });
                this._ExcelSaveAs(result, file_nm);
              } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
              }
            },
            /* End excel */
                
         }                         
};
/*==================================================================== END export default  ========================================================================================*/ 
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
 
