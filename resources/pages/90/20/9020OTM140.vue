<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">

        <v-card class="pa-2 pt-0" >
          <v-row align="center" justify="space-between" class="pt-2">
                <v-col md="1" class="pt-0">                   
                  <BaseCheckbox :label="$t('bal')" true-value="Y" false-value="N" v-model="tab01.chkBalance" />
                </v-col>
                <v-col md="1" class="pt-0">                   
                  <BaseDatePicker v-model="tab01.dtOrdFrom" :label="$t('order_dt_from')"></BaseDatePicker>
                </v-col>                        
                <v-col md="1" class="pt-0">                   
                  <BaseDatePicker v-model="tab01.dtOrdTo" :label="$t('order_dt_to')"></BaseDatePicker>
                </v-col> 
                <v-col md="1" class="pt-0">                                    
                </v-col>   
                <v-col md="1" class="pt-0">                   
                  <BaseDatePicker v-model="tab01.dtETDFrom" :label="$t('etd_dt_from')"></BaseDatePicker>
                </v-col>                        
                <v-col md="1" class="pt-0">                   
                  <BaseDatePicker v-model="tab01.dtETDTo" :label="$t('etd_dt_to')"></BaseDatePicker>
                </v-col> 
                <v-col md="1" class="pt-0">                                    
                </v-col>   
                <v-col md="1" class="pt-0">                   
                  <BaseDatePicker v-model="tab01.dtSlipFrom" :label="$t('slip_dt_from')"></BaseDatePicker>
                </v-col>                        
                <v-col md="1" class="pt-0">                   
                  <BaseDatePicker v-model="tab01.dtSlipTo" :label="$t('slip_dt_to')"></BaseDatePicker>
                </v-col>                          
                               
                <v-col md="3" class="pt-0">                   
                  <v-row justify="end" class="mr-1">
                    <BaseButton icon_type="search" :btn_text="$t('search_master')" :disabled="isProcessing" @onclick="OnSearch(1)"/>                    
                  </v-row>   
                </v-col> 
                                    
          </v-row>
          <v-row align="center" justify="space-between">
              <v-card class="pa-2 pt-0" width="1%" flat tile >
                
              </v-card> 
              <v-card class="pt-0" width="14%" :color="this.Color_1">
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="12" class="pt-0" align="center">                   
                    <b>{{$t('so')}}</b>
                  </v-col>                  
                </v-row>
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                   
                    <BaseCheckbox true-value="Y" false-value="N" v-model="tab01.chkSO" />
                  </v-col>
                  <v-col md="6" class="pt-0" align="end" > 
                    <i style="color:red; ">{{this.qty_1}}</i>                                      
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="4" class="pt-0">                                     
                  </v-col>
                  <v-col md="6" class="pt-0" align="end" >                   
                    {{this.rows_1}} {{this.$t('records')}}
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                </v-row>  
              </v-card> 
              <v-card class="pt-0" width="14%"  :color="this.Color_2">
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="12" class="pt-0" align="center">                   
                    <b>{{$t('production')}}</b>
                  </v-col>                  
                </v-row>
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                   
                    <BaseCheckbox true-value="Y" false-value="N" v-model="tab01.chkProd" />
                  </v-col>
                  <v-col md="6" class="pt-0" align="end" > 
                    <i style="color:red; ">{{this.qty_2}}</i>                                      
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="4" class="pt-0">                                     
                  </v-col>
                  <v-col md="6" class="pt-0" align="end" >                   
                    {{this.rows_2}} {{this.$t('records')}}
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                </v-row>  
              </v-card> 
              <v-card class="pt-0" width="14%"  :color="this.Color_3">
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="12" class="pt-0" align="center">                   
                    <b>{{$t('fg_stock')}}</b>
                  </v-col>                  
                </v-row>
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                   
                    <BaseCheckbox true-value="Y" false-value="N" v-model="tab01.chkFG" />
                  </v-col>
                  <v-col md="6" class="pt-0" align="end" > 
                    <i style="color:red; ">{{this.qty_3}}</i>                                      
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="4" class="pt-0">                                     
                  </v-col>
                  <v-col md="6" class="pt-0" align="end" >                   
                    {{this.rows_3}} {{this.$t('records')}}
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                </v-row>  
              </v-card>
              <v-card class="pt-0" width="14%"  :color="this.Color_4">
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="12" class="pt-0" align="center">                   
                    <b>{{$t('deli_request')}}</b>
                  </v-col>                  
                </v-row>
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                   
                    <BaseCheckbox true-value="Y" false-value="N" v-model="tab01.chkDeliReq" />
                  </v-col>
                  <v-col md="6" class="pt-0" align="end" > 
                    <i style="color:red; ">{{this.qty_4}}</i>                                      
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="4" class="pt-0">                                     
                  </v-col>
                  <v-col md="6" class="pt-0" align="end" >                   
                    {{this.rows_4}} {{this.$t('records')}}
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                </v-row>  
              </v-card>
              <v-card class="pt-0" width="14%"  :color="this.Color_5">
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="12" class="pt-0" align="center">                   
                    <b>{{$t('pp_waiting')}}</b>
                  </v-col>                  
                </v-row>
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                   
                    <BaseCheckbox true-value="Y" false-value="N" v-model="tab01.chkPPWaiting" />
                  </v-col>
                  <v-col md="6" class="pt-0" align="end" > 
                    <i style="color:red; ">{{this.qty_5}}</i>                                      
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="4" class="pt-0">                                     
                  </v-col>
                  <v-col md="6" class="pt-0" align="end" >                   
                    {{this.rows_5}} {{this.$t('records')}}
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                </v-row>  
              </v-card>
              <v-card class="pt-0" width="14%"  :color="this.Color_6">
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="12" class="pt-0" align="center">                   
                    <b>{{$t('preparation')}}</b>
                  </v-col>                  
                </v-row>
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                   
                    <BaseCheckbox true-value="Y" false-value="N" v-model="tab01.chkPre" />
                  </v-col>
                  <v-col md="6" class="pt-0" align="end" > 
                    <i style="color:red; ">{{this.qty_6}}</i>                                      
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="4" class="pt-0">                                     
                  </v-col>
                  <v-col md="6" class="pt-0" align="end" >                   
                    {{this.rows_6}} {{this.$t('records')}}
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                </v-row>  
              </v-card>
              <v-card class="pt-0" width="14%"  :color="this.Color_7">
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="12" class="pt-0" align="center">                   
                    <b>{{$t('deliveried')}}</b>
                  </v-col>                  
                </v-row>
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                   
                    <BaseCheckbox true-value="Y" false-value="N" v-model="tab01.chkDelied" />
                  </v-col>
                  <v-col md="6" class="pt-0" align="end" > 
                    <i style="color:red; ">{{this.qty_7}}</i>                                      
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col md="4" class="pt-0">                                     
                  </v-col>
                  <v-col md="6" class="pt-0" align="end" >                   
                    {{this.rows_7}} {{this.$t('records')}}
                  </v-col>
                  <v-col md="2" class="pt-0" align="end">                                     
                  </v-col>
                </v-row>  
              </v-card>
              <v-card class="pa-2 pt-0" width="1%" flat tile >
              
              </v-card> 
           
          </v-row>  
           <v-row align="center" justify="space-between" class="pt-2">                             
                <v-col md="2" class="pt-0">
                  <BaseInput  v-model="tab01.txtSlipNo"  :label="$t('slip_ref_no')"></BaseInput>  
                </v-col> 
                <v-col md="2" class="pt-0">                   
                  <BaseInput  v-model="tab01.txtCust"  :label="$t('cust')"></BaseInput> 
                </v-col>              
                <v-col md="2" class="pt-0">                   
                  <BaseInput  v-model="tab01.txtSONo"  :label="$t('so_no')"></BaseInput> 
                </v-col>
                <v-col md="2" class="pt-0">                   
                  <BaseInput  v-model="tab01.txtGrade"  :label="$t('grade')"></BaseInput> 
                </v-col>
                <v-col md="2" class="pt-0">                   
                  <BaseInput  v-model="tab01.txtItem"  :label="$t('item')"></BaseInput> 
                </v-col>
                
                <v-col md="2" class="pt-0">                   
                  <v-row justify="end" class="mr-1">
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(2)"/>                    
                  </v-row>   
                </v-col>                      
          </v-row>
        </v-card>    

            <v-card class="pt-0">
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail11" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.65"                    
                    sel_procedure="LG_SEL_9020OTM140_01" 
                    upd_procedure="LG_UPD_9020OTM140_01_1"
                    @onRowPrepared = "onRowPreparedGrid11"
                    :filter_paras="[
                                  tab01.chkBalance,
                                  tab01.dtOrdFrom,  
                                  tab01.dtOrdTo,
                                  tab01.dtETDFrom,
                                  tab01.dtETDTo,
                                  tab01.chkSO,
                                  tab01.chkProd,
                                  tab01.chkFG,
                                  tab01.chkDeliReq,
                                  tab01.chkPPWaiting,
                                  tab01.chkPre,
                                  tab01.chkDelied,
                                  tab01.txtCust,
                                  tab01.txtSONo,
                                  tab01.txtGrade,
                                  tab01.txtItem,
                                  tab01.dtSlipFrom,
                                  tab01.dtSlipTo,
                                  tab01.txtSlipNo       
                                  ]"  
                                                    
                    :header="[                        
                      {dataField: 'PARTNER_NAME',caption: this.$t('customer'), allowEditing: false }, 
                      {dataField: 'ORDER_DT',caption: this.$t('order_date'), allowEditing: false, dataType: 'date' }, 
                      {dataField: 'SLIP_NO',caption: this.$t('so_no'), allowEditing: false },
                      {dataField: 'ORD_QTY',caption: this.$t('order_qty'), allowEditing: false, formatFloat:'0' },  
                      {dataField: 'DELI_QTY',caption: this.$t('deli_qty'), allowEditing: false, formatFloat:'0'}, 
                      {dataField: 'TRANS_DT',caption: this.$t('trans_dt'), allowEditing: false, dataType: 'date'}, 
                      {dataField: 'TRANS_TYPE',caption: this.$t('trans_type'), allowEditing: false }, 
                      {dataField: 'SLIP_NO_2',caption: this.$t('slip_no'), allowEditing: false }, 
                      {dataField: 'REF_NO',caption: this.$t('ref_no'), allowEditing: false }, 
                      {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },  
                      {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false, width: 250 },  
                      {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false },  
                      {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: false },  
                      {dataField: 'PO_NO',caption: this.$t('po_no'), allowEditing: false},  
                      {dataField: 'GRADE',caption: this.$t('grade'), allowEditing: false },  
                      {dataField: 'TRANS_QTY',caption: this.$t('trans_qty'), allowEditing: false },  
                      {dataField: 'WH',caption: this.$t('wh'), allowEditing: false},  
                      {dataField: 'CHARGER',caption: this.$t('charger'), allowEditing: false },  
                      {dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: false },  
                     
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
      chkBalance: "N",
      dtOrdFrom: "",  
      dtOrdTo: "",
      dtETDFrom: "",
      dtETDTo: "",
      dtSlipFrom: "",
      dtSlipTo: "",      
      txtSlipNo: "",   
      txtCust: "",
      txtSONo: "",
      txtGrade: "",
      txtItem: "",
      chkSO: "N",
      chkProd: "N",
      chkFG: "N",
      chkDeliReq: "N",
      chkPPWaiting: "N",
      chkPre: "N",
      chkDelied: "N"
    },


    lstHeader01:[],
    limitHeight01: 0,
    limitHeight02: 0,

    Color_1: "#FFFFFF",
		Color_2: "#99FF99",
		Color_3: "#D3D3D3",
		Color_4: "#00CCFF",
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
          updpro: "lg_pro_9020OTM140_01",
          para: [
                 this.tab01.chkBalance,
                 this.tab01.dtOrdFrom,
                 this.tab01.dtOrdTo,
                 this.tab01.dtETDFrom,
                 this.tab01.dtETDTo,
                 this.tab01.dtSlipFrom,
                 this.tab01.dtSlipTo
                ]
        };
        let result01 = await this._dsoCall(dso, "process", false);     
        if (result01.length > 0)
        {
          this.qty_1 = result01[0].NUM_SO_QTY ;
          this.qty_2 = result01[0].NUM_PRODUCT_QTY ;
          this.qty_3 = result01[0].NUM_FG_QTY ;
          this.qty_4 = result01[0].NUM_REQ_QTY ;
          this.qty_5 = result01[0].NUM_PP_WAITING_QTY ;
          this.qty_6 = result01[0].NUM_PREPARE_QTY ;
          this.qty_7 = result01[0].NUM_DELI_QTY ;

          this.rows_1 = result01[0].NUM_SO ;
          this.rows_2 = result01[0].NUM_PRODUCT ;
          this.rows_3 = result01[0].NUM_FG ;
          this.rows_4 = result01[0].NUM_REQ ;
          this.rows_5 = result01[0].NUM_PP_WAITING ;
          this.rows_6 = result01[0].NUM_PREPARE ;
          this.rows_7 = result01[0].NUM_DELI ;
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
