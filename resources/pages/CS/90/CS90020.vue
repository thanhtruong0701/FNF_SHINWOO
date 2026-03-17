<template>
  <BaseTabs>
    <BaseTab :name="$t('ri_sync')">
      <v-row align="center" justify="space-between" no-gutters>               
        <v-col md="12">                 
          <v-card class="pa-2 py-0 rounded" outlined tile>
            <v-row class="pt-1" align="center" justify="space-between" >
                <v-col md="2" class="pt-2">
                  <BaseDatePicker default :label="$t('interface_date_from')" v-model="tab01.P_INF_DATE_FROM" />
                </v-col>
                <v-col md="2" class="pt-2">
                  <BaseDatePicker default :label="$t('interface_date_to')" v-model="tab01.P_INF_DATE_TO" />
                </v-col>
                <v-col md="2" class="pt-2">                 
                  <BaseInput :label="$t('RI_No')" v-model="tab01.P_RI_NO" @keyPressEnter="onClickButton('btnSearch01')" />
                </v-col>   
                <v-col md="2" class="pt-2">                 
                  <BaseInput :label="$t('Consignor')" v-model="tab01.P_CONSIGNOR" @keyPressEnter="onClickButton('btnSearch01')" />
                </v-col>  
                <v-col md="2" class="pt-2">                 
                  <BaseInput :label="$t('Item')" v-model="tab01.P_ITEM" @keyPressEnter="onClickButton('btnSearch01')" />
                </v-col>                
                            
                <v-col md="1" class="pt-0">
                  <i style="color:red; ">{{$t('rows')}} : {{this.returnRows1}}  </i>    
                </v-col>                                         
                <v-col md="1" class="pt-0" align="right" justify="space-between">  
                  <v-row justify="end" class="mr-1">
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch01')"/>
                    <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport" v-show="false"  />
                  </v-row>                                         
                </v-col>                                          
            </v-row>                                                      
          </v-card>
                    
        </v-col>
      </v-row>              
      <v-row align="center" justify="space-between" class="pa-0">
        <v-col cols="12" class="pt-0">
          <DataGridView
            column-resizing-mode="widget"
            ref="grdDetail01"                   
            sel_procedure="CW_SEL_CS90020_TAB1_1"
            upd_procedure=""
            @setDataSource="onAfterLoad('1')"
            select_mode="MultipleHideBox"
            :auto_load="false"
            :max_height="limitHeight"
                      
            :filter_paras="[
                  this.tab01.P_INF_DATE_FROM,
                  this.tab01.P_INF_DATE_TO,
                  this.tab01.P_RI_NO, 
                  this.tab01.P_ITEM,   
                  this.tab01.P_CONSIGNOR,  
                                            
              ]"                   
            :update_paras="[ 
              'PK'                       
              ]"
          :header="[           
            {dataField: 'RI_NO',caption: this.$t('RI_NO'), allowEditing: false },                                              
            {dataField: 'RI_TYPE',caption: this.$t('RI_TYPE'), allowEditing: false },                        
            {dataField: 'RI_BAR',caption: this.$t('RI_BAR'), allowEditing: false },  
            {dataField: 'ITEM_PK',caption: this.$t('ITEM_PK'), allowEditing: false },  
            {dataField: 'ITEM_CODE',caption: this.$t('ITEM_CODE'), allowEditing: false },  
            {dataField: 'ITEM_NAME',caption: this.$t('ITEM_NAME'), allowEditing: false },  
            {dataField: 'ITEM_LNAME',caption: this.$t('ITEM_LNAME'), allowEditing: false },  
            {dataField: 'ITEM_FNAME',caption: this.$t('ITEM_FNAME'), allowEditing: false },  
            {dataField: 'BIZPLACE_PARTNER_PK',caption: this.$t('BIZPLACE_PARTNER_PK'), allowEditing: false },  
            {dataField: 'BIZPLACE_PARTNER_CODE',caption: this.$t('BIZPLACE_PARTNER_CODE'), allowEditing: false },  
            {dataField: 'BIZPLACE_PARTNER_NAME',caption: this.$t('BIZPLACE_PARTNER_NAME'), allowEditing: false },  
            {dataField: 'INV_NO',caption: this.$t('INV_NO'), allowEditing: false },
            {dataField: 'CNT_NO',caption: this.$t('CNT_NO'), allowEditing: false}, 
            {dataField: 'SEQ',caption: this.$t('SEQ'), allowEditing: false}, 
            {dataField: 'IN_QTY',caption: this.$t('IN_QTY'), allowEditing: false, formatFloat:'0' },  
            {dataField: 'IFDIV',caption: this.$t('IFDIV'), allowEditing: false },                                        
            {dataField: 'CRT_DT',caption: this.$t('CRT_DT'), allowEditing: false},
            {dataField: 'SYNC_DATE',caption: this.$t('SYNC_DATE'), allowEditing: false },                                                                            
          ]"                        
          />
        </v-col>
      </v-row>
    </BaseTab>
    <BaseTab :name="$t('RR_SYNC')">
      <v-row align="center" justify="space-between" no-gutters>               
        <v-col md="12">                 
          <v-card class="pa-2 py-0 rounded" outlined tile>
            <v-row class="pt-1" align="center" justify="space-between" >
                <v-col md="1" class="pt-2">
                  <BaseDatePicker default :label="$t('interface_date_from')" v-model="tab02.P_INF_DATE_FROM" />
                </v-col>
                <v-col md="1" class="pt-2">
                  <BaseDatePicker default :label="$t('interface_date_to')" v-model="tab02.P_INF_DATE_TO" />
                </v-col> 
                                 
                <v-col md="2" class="pt-2">                 
                  <BaseInput :label="$t('Slip_No')" v-model="tab02.P_RR_NO" @keyPressEnter="onClickButton('btnSearch02')" />
                </v-col>   
                <v-col md="2" class="pt-2">                 
                  <BaseInput :label="$t('RI_No')" v-model="tab02.P_RI_NO" @keyPressEnter="onClickButton('btnSearch02')" />
                </v-col>   
                <v-col md="2" class="pt-2">                 
                  <BaseInput :label="$t('Consignor')" v-model="tab02.P_CONSIGNOR" @keyPressEnter="onClickButton('btnSearch02')" />
                </v-col>  
                <v-col md="2" class="pt-2">                 
                  <BaseInput :label="$t('Item')" v-model="tab02.P_ITEM" @keyPressEnter="onClickButton('btnSearch02')" />
                </v-col>           
                            
                <v-col md="1" class="pt-0" >
                  <i style="color:red; ">{{$t('rows')}} : {{this.returnRows2}}  </i>    
                </v-col>                                         
                <v-col md="1" class="pt-0" align="right" justify="space-between">  
                  <v-row justify="end" class="mr-1">
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch02')"/>
                    <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport" v-show="false"  />
                  </v-row>                                         
                </v-col>                                          
            </v-row>                                                      
          </v-card>
                    
        </v-col>
      </v-row>              
      <v-row align="center" justify="space-between" class="pa-0">
        <v-col cols="12" class="pt-0">
          <DataGridView
            column-resizing-mode="widget"
            ref="grdDetail02"                   
            sel_procedure="CW_SEL_CS90020_TAB2_1"
            upd_procedure=""
            @setDataSource="onAfterLoad('2')"
            select_mode="MultipleHideBox"
            :auto_load="false"
            :max_height="limitHeight"
                      
            :filter_paras="[
                  this.tab02.P_INF_DATE_FROM,
                  this.tab02.P_INF_DATE_TO,
                  this.tab02.P_RR_NO,
                  this.tab02.P_RI_NO,                      
                  this.tab02.P_ITEM,
                  this.tab02.P_CONSIGNOR  
              ]"                   
            :update_paras="[ 
              'PK'                       
              ]"
          :header="[           
            {dataField: 'INRESNO',caption: this.$t('INRESNO'), allowEditing: false },                                              
            {dataField: 'RI_NO',caption: this.$t('RI_NO'), allowEditing: false },                                              
            {dataField: 'INTYPE',caption: this.$t('INTYPE'), allowEditing: false },                        
            {dataField: 'PLT_NO',caption: this.$t('PLT_NO'), allowEditing: false },           
            {dataField: 'ITEM_CODE',caption: this.$t('ITEM_CODE'), allowEditing: false },  
            {dataField: 'ITEM_NAME',caption: this.$t('ITEM_NAME'), allowEditing: false },  
            {dataField: 'ITEM_LNAME',caption: this.$t('ITEM_LNAME'), allowEditing: false },  
            {dataField: 'ITEM_FNAME',caption: this.$t('ITEM_FNAME'), allowEditing: false },  
            {dataField: 'BIZPLACE_PARTNER_PK',caption: this.$t('BIZPLACE_PARTNER_PK'), allowEditing: false },  
            {dataField: 'BIZPLACE_PARTNER_CODE',caption: this.$t('BIZPLACE_PARTNER_CODE'), allowEditing: false },  
            {dataField: 'BIZPLACE_PARTNER_NAME',caption: this.$t('BIZPLACE_PARTNER_NAME'), allowEditing: false },  
            {dataField: 'BL_NO',caption: this.$t('BL_NO'), allowEditing: false },  
            {dataField: 'CN_NO',caption: this.$t('CN_NO'), allowEditing: false },  
            {dataField: 'SERIAL',caption: this.$t('SERIAL'), allowEditing: false },     
            {dataField: 'INQTY',caption: this.$t('IN_QTY'), allowEditing: false, formatFloat:'0' },  
            {dataField: 'RACKNO',caption: this.$t('RACKNO'), allowEditing: false},
            {dataField: 'IFDIV',caption: this.$t('IFDIV'), allowEditing: false },                                                    
            {dataField: 'IFSENDDATE',caption: this.$t('IFSENDDATE'), allowEditing: false },     
                                                                                       
          ]"                     
          />
        </v-col>
      </v-row>
    </BaseTab>
    <BaseTab :name="$t('DI_NO')">
      <v-row align="center" justify="space-between" no-gutters>               
        <v-col md="12">                 
          <v-card class="pa-2 py-0 rounded" outlined tile>
            <v-row class="pt-1" align="center" justify="space-between" >
                <v-col md="2" class="pt-2">
                  <BaseDatePicker default :label="$t('interface_date_from')" v-model="tab03.P_INF_DATE_FROM" />
                </v-col>
                <v-col md="2" class="pt-2">
                  <BaseDatePicker default :label="$t('interface_date_to')" v-model="tab03.P_INF_DATE_TO" />
                </v-col>                  
                 <v-col md="2" class="pt-2">                 
                  <BaseInput :label="$t('DI_No')" v-model="tab03.P_DI_NO" @keyPressEnter="onClickButton('btnSearch03')" />
                </v-col>   
                <v-col md="2" class="pt-2">                 
                  <BaseInput :label="$t('Consignor')" v-model="tab03.P_CONSIGNOR" @keyPressEnter="onClickButton('btnSearch03')" />
                </v-col>  
                <v-col md="2" class="pt-2">                 
                  <BaseInput :label="$t('Item')" v-model="tab03.P_ITEM" @keyPressEnter="onClickButton('btnSearch03')" />
                </v-col>           
                            
                <v-col md="1" class="pt-0">
                  <i style="color:red; ">{{$t('rows')}} : {{this.returnRows3}}  </i>    
                </v-col>                                         
                <v-col md="1" class="pt-0" align="right" justify="space-between">  
                  <v-row justify="end" class="mr-1">
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch03')"/>
                    <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport" v-show="false"  />
                  </v-row>                                         
                </v-col>                                          
            </v-row>                                                      
          </v-card>
                    
        </v-col>
      </v-row>              
      <v-row align="center" justify="space-between" class="pa-0">
        <v-col cols="12" class="pt-0">
          <DataGridView
            column-resizing-mode="widget"
            ref="grdDetail03"                   
            sel_procedure="CW_SEL_CS90020_TAB3_1"
            upd_procedure=""
            @setDataSource="onAfterLoad('3')"
            select_mode="MultipleHideBox"
            :auto_load="false"
            :max_height="limitHeight"
                      
            :filter_paras="[
                  this.tab03.P_INF_DATE_FROM,
                  this.tab03.P_INF_DATE_TO,
                  this.tab03.P_DI_NO,                  
                  this.tab03.P_ITEM,
                  this.tab03.P_CONSIGNOR
              ]"                   
            :update_paras="[ 
              'PK'                       
              ]"
          :header="[                                                
            {dataField: 'DI_NO',caption: this.$t('DI_NO'), allowEditing: false },                                              
            {dataField: 'OUTTYPE',caption: this.$t('OUTTYPE'), allowEditing: false },                                   
            {dataField: 'ITEM_CODE',caption: this.$t('ITEM_CODE'), allowEditing: false },  
            {dataField: 'ITEM_NAME',caption: this.$t('ITEM_NAME'), allowEditing: false },  
            {dataField: 'ITEM_LNAME',caption: this.$t('ITEM_LNAME'), allowEditing: false },  
            {dataField: 'ITEM_FNAME',caption: this.$t('ITEM_FNAME'), allowEditing: false },  
            {dataField: 'BIZPLACE_PARTNER_PK',caption: this.$t('BIZPLACE_PARTNER_PK'), allowEditing: false },  
            {dataField: 'BIZPLACE_PARTNER_CODE',caption: this.$t('BIZPLACE_PARTNER_CODE'), allowEditing: false },  
            {dataField: 'BIZPLACE_PARTNER_NAME',caption: this.$t('BIZPLACE_PARTNER_NAME'), allowEditing: false },  
            {dataField: 'BL_NO',caption: this.$t('BL_NO'), allowEditing: false },  
            {dataField: 'CN_NO',caption: this.$t('CN_NO'), allowEditing: false },  
            {dataField: 'SERIAL',caption: this.$t('SERIAL'), allowEditing: false },     
            {dataField: 'QTY',caption: this.$t('QTY'), allowEditing: false, formatFloat:'0' },             
            {dataField: 'IFDIV',caption: this.$t('IFDIV'), allowEditing: false },                                                    
            {dataField: 'CRT_DT',caption: this.$t('CRT_DT'), allowEditing: false, dataType:'date'}, 
            {dataField: 'SYNC_DATE',caption: this.$t('SYNC_DATE'), allowEditing: false , dataType:'date'}                                                                        
          ]"                     
          />
        </v-col>
      </v-row>
    </BaseTab>
    <BaseTab :name="$t('DR_SYNC')">
      <v-row align="center" justify="space-between" no-gutters>               
        <v-col md="12">                 
          <v-card class="pa-2 py-0 rounded" outlined tile>
            <v-row class="pt-1" align="center" justify="space-between" >
                <v-col md="1" class="pt-2">
                  <BaseDatePicker default :label="$t('interface_date_from')" v-model="tab04.P_INF_DATE_FROM" />
                </v-col>
                <v-col md="1" class="pt-2">
                  <BaseDatePicker default :label="$t('interface_date_to')" v-model="tab04.P_INF_DATE_TO" />
                </v-col> 
                                 
                <v-col md="2" class="pt-2">                 
                  <BaseInput :label="$t('Slip_No')" v-model="tab04.P_DR_NO" @keyPressEnter="onClickButton('btnSearch02')" />
                </v-col>   
                <v-col md="2" class="pt-2">                 
                  <BaseInput :label="$t('DI_No')" v-model="tab04.P_DI_NO" @keyPressEnter="onClickButton('btnSearch02')" />
                </v-col>   
                <v-col md="2" class="pt-2">                 
                  <BaseInput :label="$t('Consignor')" v-model="tab04.P_CONSIGNOR" @keyPressEnter="onClickButton('btnSearch02')" />
                </v-col>  
                <v-col md="2" class="pt-2">                 
                  <BaseInput :label="$t('Item')" v-model="tab04.P_ITEM" @keyPressEnter="onClickButton('btnSearch02')" />
                </v-col>           
                            
                <v-col md="1" class="pt-0" >
                  <i style="color:red; ">{{$t('rows')}} : {{this.returnRows2}}  </i>    
                </v-col>                                         
                <v-col md="1" class="pt-0" align="right" justify="space-between">  
                  <v-row justify="end" class="mr-1">
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch02')"/>
                    <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport" v-show="false"  />
                  </v-row>                                         
                </v-col>                                          
            </v-row>                                                      
          </v-card>
                    
        </v-col>
      </v-row>              
      <v-row align="center" justify="space-between" class="pa-0">
        <v-col cols="12" class="pt-0">
          <DataGridView
            column-resizing-mode="widget"
            ref="grdDetail04"                   
            sel_procedure="CW_SEL_CS90020_TAB4_1"
            upd_procedure=""
            @setDataSource="onAfterLoad('4')"
            select_mode="MultipleHideBox"
            :auto_load="false"
            :max_height="limitHeight"
                      
            :filter_paras="[
                  this.tab04.P_INF_DATE_FROM,
                  this.tab04.P_INF_DATE_TO,
                  this.tab04.P_DR_NO,
                  this.tab04.P_DI_NO,                   
                  this.tab04.P_ITEM,
                  this.tab04.P_CONSIGNOR
              ]"                   
            :update_paras="[ 
              'PK'                       
              ]"
          :header="[           
            {dataField: 'OUTRESNO',caption: this.$t('OUTRESNO'), allowEditing: false },                                              
            {dataField: 'DI_NO',caption: this.$t('DI_NO'), allowEditing: false },                                              
            {dataField: 'OUTTYPE',caption: this.$t('OUTTYPE'), allowEditing: false },                        
            {dataField: 'PLT_NO',caption: this.$t('PLT_NO'), allowEditing: false },           
            {dataField: 'ITEM_CODE',caption: this.$t('ITEM_CODE'), allowEditing: false },  
            {dataField: 'ITEM_NAME',caption: this.$t('ITEM_NAME'), allowEditing: false },  
            {dataField: 'ITEM_LNAME',caption: this.$t('ITEM_LNAME'), allowEditing: false },  
            {dataField: 'ITEM_FNAME',caption: this.$t('ITEM_FNAME'), allowEditing: false },  
            {dataField: 'BIZPLACE_PARTNER_PK',caption: this.$t('BIZPLACE_PARTNER_PK'), allowEditing: false },  
            {dataField: 'BIZPLACE_PARTNER_CODE',caption: this.$t('BIZPLACE_PARTNER_CODE'), allowEditing: false },  
            {dataField: 'BIZPLACE_PARTNER_NAME',caption: this.$t('BIZPLACE_PARTNER_NAME'), allowEditing: false },  
            {dataField: 'BL_NO',caption: this.$t('BL_NO'), allowEditing: false },  
            {dataField: 'CN_NO',caption: this.$t('CN_NO'), allowEditing: false },  
            {dataField: 'SERIAL',caption: this.$t('SERIAL'), allowEditing: false },     
            {dataField: 'OUT_QTY',caption: this.$t('OUT_QTY'), allowEditing: false, formatFloat:'0' },  
            {dataField: 'RACKNO',caption: this.$t('RACKNO'), allowEditing: false},
            {dataField: 'IFDIV',caption: this.$t('IFDIV'), allowEditing: false },                                                    
            {dataField: 'IFSENDDATE',caption: this.$t('IFSENDDATE'), allowEditing: false },     
                                                                                       
          ]"                     
          />
        </v-col>
      </v-row>
    </BaseTab>    
  </BaseTabs>
</template>

<script>

import DateControlPicker from '@/components/control/DateControl';
import DatePicker from "@/components/control/DatePicker";
import PartnerDialog from '@/components/dialog/PartnerDialog';

export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    'date-control': DateControlPicker,
    PartnerDialog
  },
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstStorage1: [],  
      selectList:[],
      selectedDatas:[]
    },
    selectedTab: "1",
    CustomerType: "",
    returnRows1: 0,   
    returnRows2: 0,   
    returnRows3: 0,   
    returnRows4: 0,   
    tab01:{
      P_INF_DATE_FROM: "",
      P_INF_DATE_TO: "",
      P_RI_NO: "",
      P_CONSIGNOR: "",
      P_ITEM: ""        
    },
    tab02:{
      P_INF_DATE_FROM: "",
      P_INF_DATE_TO: "",
      P_RR_NO: "",
      P_RI_NO: "",
      P_CONSIGNOR: "",
      P_ITEM: ""        
    },
    tab03:{
      P_INF_DATE_FROM: "",
      P_INF_DATE_TO: "",
      P_DI_NO: "",
      P_CONSIGNOR: "",
      P_ITEM: ""        
    },
    tab04:{
      P_INF_DATE_FROM: "",
      P_INF_DATE_TO: "",
      P_DR_NO: "",
      P_DI_NO: "",
      P_CONSIGNOR: "",
      P_ITEM: ""           
    },
  
    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    //this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
  },


  watch: {   
  },
  mounted() {
  
    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.9 ;
    }
  },
  methods: {

    onAfterLoad(id)
    {
      switch (id)
      {
        case '1':
            this.returnRows1 = this.$refs.grdDetail01.getDataSource().length;
          break;
        case '2':
          this.returnRows2 = this.$refs.grdDetail02.getDataSource().length;
          break;
        case '3':
          this.returnRows3 = this.$refs.grdDetail03.getDataSource().length;
          break;
        case '4':
          this.returnRows4 = this.$refs.grdDetail04.getDataSource().length;
          break;        
      }
      
    },

  
    onClickButton(obj) {
      switch (obj) {
        case "btnSearch01":
          this.$refs.grdDetail01.loadData();        
          break;  
        case "btnSearch02":
          this.$refs.grdDetail02.loadData();        
          break; 
        case "btnSearch03":
          this.$refs.grdDetail03.loadData();        
          break;                         
        case "btnSearch04":
          this.$refs.grdDetail04.loadData();        
          break;    
            
      }
    },

  
     async onReport() {
       if (!this._hasValue(this.tab01.P_CONSIGNOR_PK))
       {
         this.showNotification(
              "danger",
              this.$t("please_select_one_consignor"),
              "",
              4000
            );
         return;
       }
        let p_param = [
          this.tab01.P_TCO_COMPANY_PK,
                          this.tab01.P_TAC_ABPL_PK,
                          this.tab01.P_TLG_IN_STORAGE_PK,
                          this.tab01.P_LOCATION,
                          this.tab01.P_CONSIGNOR,
                          this.tab01.P_CONSIGNOR_PK,
                          this.tab01.P_RO_NO,
                          this.tab01.P_ITEM_SEARCH,
                          this.tab01.P_PALLET_NO,
                          this.tab01.P_STOCK_DATE_FROM,
                          this.tab01.P_EXP_DATE_FR,
                          this.tab01.P_EXP_DATE_TO   
        ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";      
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/80/rpt_CS80050_01.xlsx"; 
            report_name = "rpt_CS80050_01.xlsx"; 


            excel = [
              //sheet1
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:K3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.tab01.P_TAC_ABPL_PK]  },//header
                  { range: "A6:K6", proc: "CW_RPT_CS80050_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 9, proc: "CW_RPT_CS80050_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"],
                  }
                ],
              },
            ];

            break;
          }

          default: report_path=""; break;
        }

        if(!report_path) {
          this.showNotification(
              "danger",
              this.$t("please_select_report"),
              "",
              4000
            );
          return;
        }

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
        if(res){
          this._ExcelSaveAs(res, report_name);         
        } else {
          
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }

      },


  }
};
</script>

<style>
.btn {
  min-width: 100px;
  min-height: 30px;
  max-width: 100px;
  max-height: 30px;
}
</style>
