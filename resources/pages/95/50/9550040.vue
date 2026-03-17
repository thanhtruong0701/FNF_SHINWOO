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
                  <BaseSelect :label="$t('item_group')" :lstData="groupList" item-text="GRP_NM" item-value="PK" v-model="selectedGroup"  />
                  <div class="mx-2"></div>
                  <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="On_Click('GRD_LEFT')" />
                </div>
              </v-col>
            
              <!-- Consignor -->
              <v-col cols="12" class="pt-2">
                <v-text-field clearable dense hide-details :label="$t('part')" v-model="txt_part_s" @keypress.enter="On_Click('GRD_LEFT')"></v-text-field>
              </v-col>
             
            </v-row>
            <!-- Data Table -->
            <v-row dense align="center" justify="space-between">
              <v-col cols="12" class="px-0 pt-0">
                <DataGridView 
                  ref="dataGridLeft" 
                  :header="[  {  dataField: 'ITEM_CODE',            caption: this.$t('item_code') , allowEditing: false },
                              {  dataField: 'ITEM_NAME',       caption: this.$t('item_name') , allowEditing: false }
                              

                           ]"
                  sel_procedure="LG_SEL_9550040_1" 
                  :filter_paras="[this.selectedGroup, this.txt_part_s ]" 
                  :max_height="limitHeightLeft" 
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
                    :header="[ {  dataField: 'SEQ',           caption: this.$t('seq') , allowEditing: false },
                               {  dataField: 'MOLD_CODE',       caption: this.$t('mold_code') , allowEditing: false, allowMerge: true },
                               {  dataField: 'MOLD_PROD_CODE',  caption: this.$t('mold_prod_code') , allowEditing: false },
                               {  dataField: 'MOLD_PROD_NAME',  caption: this.$t('mold_prod_name') , allowEditing: false }, 
                               {  dataField: 'CAVITY_CODE',     caption: this.$t('cavity_code') , allowEditing: false },
                               {  dataField: 'MOLD_ITEM_CODE',  caption: this.$t('mold_item_code') , allowEditing: false },
                               {  dataField: 'MOLD_ITEM_NAME',  caption: this.$t('mold_item_name') , allowEditing: false },
                              
                           ]" 
                    sel_procedure="LG_SEL_9550040_2_NOCACHE" 
                    :filter_paras="[this.txt_item_pk, this.txt_partcode]" 
                    :max_height="limitHeightRight-30" 
                    @is_process="isProcessing=$event"
                    @cellDblClick="onCellDbClick"
                  />
               
            
            </div>
          </div>
         
        </v-card>
      </v-col>
    </v-row>
      <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
      <alert-dialog ref="alertDialog"></alert-dialog>
      <v-dialog ref="dlg_part_code" @callBackData="onSelectItemInfo"  v-model="dlg_part_code" max-width="800">
        <v-card>
            <v-card-title class="headline primary-gradient white--text py-2">
                <span>{{ $t("part_code_list") }}</span>
                <v-spacer></v-spacer>
                <v-icon dark @click="dlg_part_code = false">mdi-close-thick</v-icon>
            </v-card-title>
            <v-card-actions>
                <v-container fluid class="pt-2">
                    <v-row no-gutters>
                        <v-col cols="3">

                        </v-col>
                        <v-col cols="3">

                        </v-col>
                        <v-col cols="2">

                        </v-col>
                        <v-spacer></v-spacer>
                        <v-col cols="2">
                         
                        </v-col>
                        <v-col cols="2">
                           
                        </v-col>
                    </v-row>
                    <v-row>
                        <v-col cols="12">
                            <DataGridView ref="grid_PartCode" 
                            :header="[  {  dataField: 'SEQ',           caption: this.$t('seq') , allowEditing: false },
                                        {  dataField: 'PART_CODE',     caption: this.$t('part_code') , allowEditing: false },
                                        {  dataField: 'PART_NAME',     caption: this.$t('part_name') , allowEditing: false },
                                        {  dataField: 'UOM',           caption: this.$t('uom') , allowEditing: false },
                                       
                                    ]" 
                             sel_procedure="LG_SEL_9550040_3_NOCACHE" 
                             :filter_paras="[this.txt_mold_pk]" 
                             :max_height="limitHeight-180" 
                               @is_process="isProcessing=$event"
                              />
                        </v-col>
                    </v-row>
                </v-container>
            </v-card-actions>
        </v-card>
    </v-dialog>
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
                dlg_part_code:false,

          }),
        /*############### created #######################*/
          created() 
          {    
              //this.selectedCompany = this.user.TCO_COMPANY_PK
              this.getListCodes() 
          },
        /*############### watch ######################*/
          watch:
          { 
                         

             //-------end pop_tab_idx------------ 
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
                //------------------------------------------------------------------
                async getListCodes() 
                {
                                     
                    const dsoGroup =  { type: "list",
                                       selpro: "LG_SEL_9550040_GROUP"
                                      };
                    const result = await this._dsoCall(dsoGroup, "select", false);
                    if (result) {
                      this.groupList = result;
                    } else {
                      this.groupList = [];
                    }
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
                onSelectItemInfo(item)
                {
                  this.$refs.grid_PartCode.loadData();

                },
                //--------------------------------------------
                 onCellDbClick(_event) 
                 {
                   this.txt_mold_pk = _event.data.TLG_MA_MOLD_PK;;
                   this.dlg_part_code = true;
                   setTimeout(() => {
                         this.$refs.grid_PartCode.loadData();
                    }, 100);
                 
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
                onCellClickGrdSearch(_event)
                {
                    this.txt_item_pk = _event.data.TLG_IT_ITEM_PK;
                    this.$refs.dataGridSummary.loadData();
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
 
