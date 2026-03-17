<template>
  <BaseTabs>
    <BaseTab :name="$t('interface_log')">
      <v-row align="center" justify="space-between" no-gutters>               
        <v-col md="12">                 
          <v-card class="pa-2 py-0 rounded" outlined tile>
            <v-row class="pt-1" align="center" justify="space-between" >
                <v-col md="3" class="pt-2">
                  <BaseDatePicker default :label="$t('interface_date_from')" v-model="tab01.P_INF_DATE_FROM" />
                </v-col>
                <v-col md="3" class="pt-2">
                  <BaseDatePicker default :label="$t('interface_date_to')" v-model="tab01.P_INF_DATE_TO" />
                </v-col>
                
                <v-col md="3" class="pt-2">                 
                </v-col>   
                            
                <v-col md="1" class="pt-0">
                  <i style="color:red; ">{{$t('rows')}} : {{this.returnRows1}}  </i>    
                </v-col>                                         
                <v-col md="2" class="pt-0" align="right" justify="space-between">  
                  <v-row justify="end" class="mr-1">

                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch01')"/>
                    <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport" v-show="false"  />
                    <BaseButton icon_type="sync" :btn_text="$t('sync_basic_infor')" :disabled="isProcessing" @onclick="onClickButton('btnSync')"/>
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
            sel_procedure="CW_SEL_CS10110_1"
            upd_procedure=""
            @setDataSource="onAfterLoad('1')"
            select_mode="MultipleHideBox"
            :auto_load="false"
            :max_height="limitHeight"
                      
            :filter_paras="[
                  this.tab01.P_INF_DATE_FROM,
                  this.tab01.P_INF_DATE_TO                           
              ]"                   
            :update_paras="[ 
              'PK'                       
              ]"            
          :header="[           
            {dataField: 'INF_DATE',caption: this.$t('INF_DATE'), allowEditing: false },                                              
            {dataField: 'OBJECT_INF',caption: this.$t('OBJECT_INF'), allowEditing: false },                        
            {dataField: 'DB_LINK_NAME',caption: this.$t('DB_LINK_NAME'), allowEditing: false},
            {dataField: 'DESCRIPTION',caption: this.$t('DESCRIPTION'), allowEditing: false }, 
            {dataField: 'EXEC_KEY',caption: this.$t('EXEC_KEY'), allowEditing: false},                                                                            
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
      P_INF_DATE_TO: ""         
    },
    tab02:{
      P_INF_DATE_FROM: "",
      P_INF_DATE_TO: "",
      P_CONSIGNOR: ""        
    },
    tab03:{
      P_INF_DATE_FROM: "",
      P_INF_DATE_TO: "",
      P_ITEM: ""        
    },
    tab04:{
      P_INF_DATE_FROM: "",
      P_INF_DATE_TO: "",
      P_EMPLOYEE: ""        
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
      }
      
    },

    onClickLabel(obj){
      if(this.isPopYN)
      {
        return
      }
      switch(obj){
        case 'CUSTOMER01':
          this.CustomerType = obj;
          this.$refs.delitoDialog.dialogIsShow = true;
          break;    
      }
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch01":
          this.$refs.grdDetail01.loadData();        
          break;  
        case "btnSync":
          this.syncData();
          break;    
      
      }
    },

     async syncData(action) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_BASIC_SYNC",
        para: [''],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success","Information",this.$t("success"));
        this.$refs.grdDetail01.loadData();     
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
                  // { range: "A1:K3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.]  },//header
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
