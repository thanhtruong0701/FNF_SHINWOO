<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">

        <v-card class="pa-2 pt-0" >
          <v-row align="center" justify="space-between">
              <v-card class="pa-2 pt-0" width="2%" flat tile >
                
              </v-card> 
              <v-card class="pa-3" width="96%">
                <v-row align="center" justify="space-between" class="pt-2">
                <v-col md="2" class="pt-0">                   
                  <BaseDatePicker v-model="tab01.P_FROM_DATE" :label="$t('wi_dt_from')" default></BaseDatePicker>
                </v-col>                        
                <v-col md="2" class="pt-0">                   
                  <BaseDatePicker v-model="tab01.P_TO_DATE" :label="$t('wi_dt_to')" default></BaseDatePicker>
                </v-col> 

                <v-col md="2" class="pt-0">                   
                  <BaseInput  v-model="tab01.P_WI_NO"  :label="$t('wi_no')"></BaseInput> 
                </v-col>                        
                <v-col md="2" class="pt-0">                   
                  <BaseInput  v-model="tab01.P_SHELL_ID"  :label="$t('shell_id')"></BaseInput> 
                </v-col>   
                <v-col md="2" class="pt-0">                   
                  <BaseInput  v-model="tab01.P_SHAFT_ID"  :label="$t('shaft_id')"></BaseInput> 
                </v-col>                         
                               
                <v-col md="2" class="pt-0">                   
                  <v-row justify="end" class="mr-1">
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(1)"/>                    
                  </v-row>   
                </v-col> 
                </v-row>
              </v-card> 
              <v-card class="pa-2 pt-0" width="2%" flat tile >
                
              </v-card>                       
          </v-row>
          <v-row align="center" justify="space-between">
              <v-card class="pa-2 pt-0" width="2%" flat tile >
                
              </v-card> 
              <v-card class="pa-3" width="24%" :color="this.Color_1">
                <v-row align="center" justify="space-between" class="pt-2">
                  <v-col md="6" class="pt-0" align="begin">                   
                    <b>{{$t('total')}}</b>
                  </v-col> 
                  <v-col md="5" class="pt-0" align="end" > 
                    <b style="color:red; ">{{this.qty_1}}</b>                                      
                  </v-col>  
                  <v-col md="1" class="pt-0" align="end" > 
                                                    
                  </v-col>                  
                </v-row>
                                
              </v-card> 
              <v-card class="pa-3" width="24%"  :color="this.Color_2">
                <v-row align="center" justify="space-between" class="pt-2">
                  <v-col md="6" class="pt-0" align="begin">                   
                    <b>{{$t('pass')}}</b>
                  </v-col> 
                  <v-col md="5" class="pt-0" align="end" > 
                    <b style="color:red; ">{{this.qty_2}}</b>                                      
                  </v-col> 
                  <v-col md="1" class="pt-0" align="end" > 
                                                     
                  </v-col>                 
                </v-row>
              
              </v-card> 
              <v-card class="pa-3" width="24%"  :color="this.Color_3">
                <v-row align="center" justify="space-between" class="pt-2">
                  <v-col md="6" class="pt-0" align="begin">                   
                    <b>{{$t('fail')}}</b>
                  </v-col>     
                   <v-col md="5" class="pt-0" align="end" > 
                    <b style="color:red; ">{{this.qty_3}}</b>                                      
                  </v-col>   
                  <v-col md="1" class="pt-0" align="end" > 
                                                      
                  </v-col>           
                </v-row>
                
              </v-card>
              <v-card class="pa-3" width="24%"  :color="this.Color_4">
                <v-row align="center" justify="space-between" class="pt-2">
                  <v-col md="6" class="pt-0" align="begin">                   
                    <b>{{$t('waiting')}}</b>
                  </v-col>  
                   <v-col md="5" class="pt-0" align="end" > 
                    <b style="color:red; ">{{this.qty_4}}</b>                                      
                  </v-col>  
                  <v-col md="1" class="pt-0" align="end" > 
                                                      
                  </v-col>               
                </v-row>  
              </v-card>
             
              <v-card class="pa-2 pt-0" width="2%" flat tile >
              
              </v-card> 
           
          </v-row>  
 
        </v-card>    

            <v-card class="pt-0">
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail11" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.65"                    
                    sel_procedure="LG_SEL_FPPW270_1" 
                    upd_procedure="LG_SEL_FPPW270_1"
                    @onCellPrepared = "onCellPreparedGrid11"
                    :filter_paras="[
                                  tab01.P_FROM_DATE,  
                                  tab01.P_TO_DATE,  
                                  tab01.P_WI_NO,                               
                                  tab01.P_SHELL_ID,
                                  tab01.P_SHAFT_ID,
                                         
                                  ]"  
                                            
                    :header="[                        
                      {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat: 0 }, 
                      {dataField: 'WORK_DT',caption: this.$t('wi_date'), allowEditing: false, dataType: 'date' }, 
                      {dataField: 'SCAN_DATE',caption: this.$t('scan_date'), allowEditing: false, dataType: 'date' },
                      {dataField: 'WI_NO',caption: this.$t('wi_no'), allowEditing: false, width: 180 },
                      {dataField: 'VALIDATE_STATUS',caption: this.$t('validation'), allowEditing: false, alignment: 'center', width: 80 }, 
                      {
                          caption: this.$t('shell'), allowEditing: false, 
                          columns: [
                            {dataField: 'SHELL_ITEM', caption: this.$t('wi_shell'), allowEditing: false, width: 180},
                            {dataField: 'RESULT_SHELL_ITEM', caption: this.$t('actual_shell'), allowEditing: false, width: 180},
                            {dataField: 'STOCK_OUT', caption: this.$t('stock_out_slip'), alignment: 'center', allowEditing: false, width: 80},
                            {dataField: 'SHELL_STATUS', caption: this.$t('validation'), alignment: 'center', allowEditing: false, width: 80},
                          ]                
                      }, 
                      {
                          caption: this.$t('shaft'), allowEditing: false, 
                          columns: [
                            {dataField: 'SHAFT_ITEM', caption: this.$t('wi_shaft'), allowEditing: false, width: 180},
                            {dataField: 'RESULT_SHAFT_ITEM', caption: this.$t('actual_shaft'), allowEditing: false, width: 180},
                            {dataField: 'SHAFT_STATUS', caption: this.$t('validation'), alignment: 'center', allowEditing: false, width: 80},
                          ]                
                      }, 
                     
                     
                    ]"           
                    />                     
                </v-col>             
              </v-row>
            </v-card>
               
  </v-container>
</template>

<script>

export default {
  layout: "default",
  middleware: "user",
  
  components: {
   
  },
  data: () => ({
   
    isBegin: 1,
   
    dataList: {
     
      lstCompany: [],
         
    },
    isShowMess: "N",
    selectedTab: "1",
    tab01: {
      P_FROM_DATE: "",  
      P_TO_DATE: "",
       
      P_WI_NO: "",   
      P_SHELL_ID: "",
      P_SHAFT_ID: "",
     
    },


    lstHeader01:[],
    limitHeight01: 0,
    limitHeight02: 0,

    Color_1: "#D3D3D3",
		Color_2: "#99FF99",
		Color_3: "#FFFF99",
		Color_4: "#FFFFFF",
		Color_5: "#33FFCC",
		Color_6: "#FFFF99",
		Color_7: "#FF9900",
    qty_1: "0",
    qty_2: "0",
    qty_3: "0",
    qty_4: "0",
    qty_5: "0",
    qty_6: "0",
    qty_7: "0",

    rows_1: "0",
    rows_2: "0",
    rows_3: "0",
    rows_4: "0",
    rows_5: "0",
    rows_6: "0",
    rows_7: "0",

    objClick: "",
    cellDblClickgrdDetail01: {}
  }),
  created() {
    //this.getListCodes();
    /*TODO: */
   //this.SYS_SEL_LIST_COMPANY();

  },

 watch: {      
  
    "tab01.chkBalance"(val)
    {
      this.OnSearch('1');
    },       
    "tab01.chkSO"(val)
    {
      this.OnSearch('2');
    },
    "tab01.chkProd"(val)
    {
      this.OnSearch('2');
    },
    "tab01.chkFG"(val)
    {
      this.OnSearch('2');
    },
    "tab01.chkDeliReq"(val)
    {
      this.OnSearch('2');
    },
    "tab01.chkPPWaiting"(val)
    {
      this.OnSearch('2');
    },
    "tab01.chkPre"(val)
    {
      this.OnSearch('2');
    },
    "tab01.chkDelied"(val)
    {
      this.OnSearch('2');
    },
   },
 
  mounted() {
    /*TODO: */
    
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    
  },
  methods: {
    
    limitHeight() {
      this.limitHeight01 =  this.windowHeight - 250;
      this.limitHeight02 =  this.windowHeight - 250;
    },


    OnSearch(obj) { 
        if(obj=='1')
        {
          this.onGetInfo1();
          this.$refs.grdDetail11.loadData();  
        } 
        else if(obj=='2')
        {
          this.$refs.grdDetail11.loadData();  
        }                   
    },
    
    onRowClickDetail(row) {
      this.tab02.txtPartnerPK = row.data.CUST_PK;
      this.$refs.grdDetail22.loadData();  
    },

    onCellPreparedGrid11(e) {      
     if(e.rowType === "data") {  
                     
         if (e.value == "Pass")
         {
           console.log(e);
           e.cellElement.style.background = this.Color_2;
         }
         else if (e.value == "Fail")
         {
           e.cellElement.style.background = this.Color_3;
         }       
      }  
    },

    onRowPreparedGrid11(e) {      
      this.onRowPreparedGrid_ALL(e);
    },
     onRowPreparedGrid22(e) {      
      this.onRowPreparedGrid_ALL(e);
    },
    
    onRowPreparedGrid_ALL(e) {      
      if(e.rowType === "data") {  
        let _trans_type = e.data.TRANS_TYPE;
			  let _color_code = "";  
        if(_trans_type == "SO"){
          _color_code = this.Color_1;
        }else if(_trans_type == "PRODUCTION"){
          _color_code = this.Color_2;
        }else if(_trans_type == "F.G STOCK"){
          _color_code = this.Color_3;
        }else if(_trans_type == "DELI REQ"){
          _color_code = this.Color_4;
        }else if(_trans_type == "PP WAITING"){
          _color_code = this.Color_5;
        }else if(_trans_type == "PREPARATION"){
          _color_code = this.Color_6;
        }else if(_trans_type == "DELIVERED"){
          _color_code = this.Color_7;
        }
        e.rowElement.style.background = _color_code;  
       
        // else if(e.data.ROW_ORD === 2) {
        //   e.rowElement.style.fontWeight = "bold"
        //   e.rowElement.style.background = "#D7B3B3";
        // }
        // else if(e.data.ROW_ORD === 3) {
        //   e.rowElement.style.fontWeight = "bold"
        //   e.rowElement.style.background = "#EE82EE";
        // }
        // else if(e.data.ROW_ORD === 4) {
        //   e.rowElement.style.fontWeight = "bold"
        //   e.rowElement.style.background = "#CC00CC";
        // }
      }  
    },

    async onGetInfo1() {  
        const  dso = {
          type: "process",
          updpro: "LG_SEL_FPPW270_0",
          para: [
                 this.tab01.P_FROM_DATE,
                 this.tab01.P_TO_DATE
                ]
        };
        let result01 = await this._dsoCall(dso, "process", false);     
        if (result01.length > 0)
        {
          this.qty_1 = result01[0].TOTAL ;
          this.qty_2 = result01[0].PASS_NUM ;
          this.qty_3 = result01[0].FAIL_NUM ;
          this.qty_4 = result01[0].WAITING_NUM ;          
        }        
    },

   
    /*NOTE: */
    async SYS_SEL_LIST_COMPANY() {
      const dso = {
        type: "list",
        selpro: "sys_get_company",
        para: null,
      };
      this.dataList.lstCompany = await this._dsoCall(dso, "select", false);
      this.dataList.lstCompany.unshift({PK: '', TEXT: this.$t('all')});
      if (this.dataList.lstCompany.length > 0) {
        this.tab01.lstCompany = this.dataList.lstCompany[0]["PK"];        
      }     
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['LGCM0100'],  this.user.TCO_COMPANY_PK  );
      this.dataList.lstCCYConvert = lstCommoncode[0];    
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
