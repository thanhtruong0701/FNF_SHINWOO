<template>

 <BaseTabs>
    <BaseTab :name="$t('tab_01')">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                     <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch1.P_TCO_COMPANY_PK"
                              :label="$t('company')"
                              :items="dataList.lstCompany1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstCompany1')"
                              dense
                              
                              hide-details
                          />
                        </v-col>
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch1.P_TAC_ABPL_PK"
                              :label="$t('biz_center')"
                              :items="dataList.lstBizCenter1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstBizCenter1')"
                              dense
                              hide-details
                          />
                        </v-col>
                        <v-col md="3" class="pt-0">
                          <v-text-field
                            v-model="modelSearch1.P_CONSIGNOR"
                            :label="$t('consignor')"                   
                            :readonly="_hasValue(modelSearch1.P_CONSIGNOR_PK)"
                            dense
                            hide-details
                            >
                             <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER01')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER01')" />
                            </template>
                           </v-text-field>
                        </v-col>      
                        <v-col md="1" class="pt-0">
                          <BaseSelect
                            :label="$t('partner_type')"
                            v-model="modelSearch1.P_PARTNER_TYPE"
                            :lstData="dataList.lstPartnerType"
                            item-text="NAME"
                            item-value="CODE"
                            :readonly="_hasValue(modelSearch1.P_CONSIGNOR_PK)"
                          />            
                        </v-col>
                                                                                                  
                        <v-col md="4" class="pt-0" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch1')"/>
                            <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport1('pdf')" />
                            <BaseButton icon_type="print" :btn_text="$t('print_excel')" :disabled="isProcessing"  @onclick="onReport1('xlsx')" />
                          </v-row>                                         
                        </v-col>                                          
                     </v-row>
                     <v-row class="pt-1" align="center" justify="space-between" >                           
                        <v-col md="2" class="pt-0">
                          <BaseDatePicker
                            :label="$t('expired_date_from')"
                            v-model="modelSearch1.P_EXP_DATE_FROM"
                            start
                          />
                        </v-col>  
                        <v-col md="2" class="pt-0">
                          <BaseDatePicker
                            :label="$t('expired_date_to')"
                            v-model="modelSearch1.P_EXP_DATE_TO"
                            default
                          />
                        </v-col>  
                        <v-col md="2" class="pt-0">
                          <BaseInput :label="$t('ro_no')" v-model="modelSearch1.P_RO_NO" @keyPressEnter="onClickButton('btnSearch1')" />
                        </v-col>      
                        <v-col md="2" class="pt-0">
                          <BaseInput :label="$t('item')" v-model="modelSearch1.P_ITEM_SEARCH" @keyPressEnter="onClickButton('btnSearch1')" />
                        </v-col>    
                        <v-col md="4" class="pt-0">                       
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
                    sel_procedure="CW_SEL_CS80101_1_NOCACHE"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="650"
                    @onRowPrepared="onRowPrepared"
                    @cellDblClick="onCellDbClick"
                    :filter_paras="[
                          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch1.P_CONSIGNOR,
                          this.modelSearch1.P_CONSIGNOR_PK,
                          this.modelSearch1.P_EXP_DATE_FROM,
                          this.modelSearch1.P_EXP_DATE_TO,
                          this.modelSearch1.P_RO_NO,                                                                       
                          this.modelSearch1.P_ITEM_SEARCH,
                          this.modelSearch1.P_PARTNER_TYPE                                                                       
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="headers"                        
                  />
                </v-col>
              </v-row>
            
    </BaseTab>
    <BaseTab :name="$t('tab_02')">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                     <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch1.P_TCO_COMPANY_PK"
                              :label="$t('company')"
                              :items="dataList.lstCompany1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstCompany1')"
                              dense
                              
                              hide-details
                          />
                        </v-col>
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch1.P_TAC_ABPL_PK"
                              :label="$t('biz_center')"
                              :items="dataList.lstBizCenter1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstBizCenter1')"
                              dense
                              hide-details
                          />
                        </v-col>
                        <v-col md="3" class="pt-0">
                          <v-text-field
                            v-model="modelSearch2.P_CONSIGNOR"
                            :label="$t('consignor')"                   
                            :readonly="_hasValue(modelSearch2.P_CONSIGNOR_PK)"
                            dense
                            hide-details
                            >
                             <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER02')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER02')" />
                            </template>
                           </v-text-field>
                        </v-col>      
                        <v-col md="1" class="pt-0">
                          <BaseSelect
                            :label="$t('partner_type')"
                            v-model="modelSearch2.P_PARTNER_TYPE"
                            :lstData="dataList.lstPartnerType"
                            item-text="NAME"
                            item-value="CODE"
                            :readonly="_hasValue(modelSearch2.P_CONSIGNOR_PK)"
                          />            
                        </v-col>                                                             
                        <v-col md="4" class="pt-0" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch2')"/>
                            <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport2('pdf')" />
                            <BaseButton icon_type="print" :btn_text="$t('print_excel')" :disabled="isProcessing"  @onclick="onReport2('xlsx')" />
                          </v-row>                                         
                        </v-col>                                          
                     </v-row>
                     <v-row class="pt-1" align="center" justify="space-between" >                           
                        <v-col md="2" class="pt-0">
                          <BaseDatePicker
                            :label="$t('expired_date_from')"
                            v-model="modelSearch2.P_EXP_DATE_FROM"
                            start
                          />
                        </v-col>  
                        <v-col md="2" class="pt-0">
                          <BaseDatePicker
                            :label="$t('expired_date_to')"
                            v-model="modelSearch2.P_EXP_DATE_TO"
                            default
                          />
                        </v-col>  
                        <v-col md="2" class="pt-0">
                          <BaseInput :label="$t('ro_no')" v-model="modelSearch2.P_RO_NO" @keyPressEnter="onClickButton('btnSearch2')" />
                        </v-col>      
                        <v-col md="2" class="pt-0">
                          <BaseInput :label="$t('item')" v-model="modelSearch2.P_ITEM_SEARCH" @keyPressEnter="onClickButton('btnSearch2')" />
                        </v-col>  
                        <v-col md="2" class="pt-0">
                          <v-select
                              v-model="modelSearch2.P_EXPIRED_STATUS"
                              :label="$t('expired_status')"
                              :items="dataList.lstExpiredStatus"
                              item-value="CODE"
                              item-text="NAME"                             
                              dense                              
                              hide-details
                          />
                        </v-col>  
                        <v-col md="2" class="pt-0">
                          <BaseDatePicker
                            :label="$t('stock_date')"
                            v-model="modelSearch2.P_STOCK_DATE"
                            start
                          />                       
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
                    sel_procedure="CW_SEL_CS80101_2_V2_NOCACHE"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="650"
                    @onRowPrepared="onRowPrepared"
                    @onCellPrepared = "onCellPreparedGrid02"
                    @cellDblClick="onCellDbClick"
                    :filter_paras="[
                          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch2.P_CONSIGNOR,
                          this.modelSearch2.P_CONSIGNOR_PK,
                          this.modelSearch2.P_EXP_DATE_FROM,
                          this.modelSearch2.P_EXP_DATE_TO,
                          this.modelSearch2.P_RO_NO,                                                                       
                          this.modelSearch2.P_ITEM_SEARCH,
                          this.modelSearch2.P_EXPIRED_STATUS,
                          this.modelSearch2.P_STOCK_DATE,
                          this.modelSearch2.P_PARTNER_TYPE                                                                      
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="[
                    {dataField: 'PARTNER_NAME',caption: this.$t('consignor'), allowEditing: false}, 
                    {dataField: 'TRUCK_NO',caption: this.$t('truck_cont_no'), allowEditing: false}, 
                    {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false}, 
                    {dataField: 'RO_DATE2',caption: this.$t('ro_date'), allowEditing: false}, 
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false}, 
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name') , allowEditing: false, width: 250  },                                           
                    {dataField: 'MANUFACT_DATE2',caption: this.$t('manufact_date'), allowEditing: false, width: 80  },        
                    {dataField: 'EXPIRE_DATE2',caption: this.$t('expired_date'), allowEditing: false, width: 80 },
                    {dataField: 'EXPIRE_RATE',caption: this.$t('expried_rate'), allowEditing: false, formatFloat: 2, width: 80  },
                    {dataField: 'REMAIN_DAYS',caption: this.$t('remain_days'), allowEditing: false, formatFloat: 0, width: 60  },
                    {dataField: 'EXPIRE_DAYS',caption: this.$t('expired_setting_days'), allowEditing: false, formatFloat: 0,width: 60  },
                    {dataField: 'WEIGHT_UNIT',caption: this.$t('w/cnt'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },   
                    {dataField: 'PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },        
                    {dataField: 'P_COUNT',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },        
                    {dataField: 'QTY',caption: this.$t('Qty_Kg'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },        
                    {dataField: 'REMARK',caption: this.$t('Remark'), allowEditing: false }  
                  ]"                     
                  />
                </v-col>
              </v-row>
            
    </BaseTab>

     <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
    <form-detail ref="refFormDetail"  />

 </BaseTabs>      
   
</template>

<script>
import PartnerDialog from '@/components/dialog/CWPartnerDialog';
import FormDetail from "@/pages/CS/80/CS80101_POP01";
export default {
  layout: "default",
  middleware: "user",

  components: {
    PartnerDialog,
    FormDetail
  },
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstStorage1: [],  
      lstExpiredStatus:[],
      selectedDatas:[],
       lstPartnerType: [],
    },
    selectedTab: "1",
    CustomerType: "",
    returnRows: 0,   
    modelSearch1:{
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "",
      P_TLG_IN_STORAGE_PK: "",
      P_LOCATION: "",      
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_RO_NO: "",
      P_RESULT_NO: "",
      P_ITEM_SEARCH: "",
      P_PALLET_NO: "",
      P_EXP_DATE_FROM: "",
      P_EXP_DATE_TO: "",
      P_PARTNER_TYPE: ""       
    },
    modelSearch2:{
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "",
      P_TLG_IN_STORAGE_PK: "",
      P_LOCATION: "",      
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_RO_NO: "",
      P_RESULT_NO: "",
      P_ITEM_SEARCH: "",
      P_PALLET_NO: "",
      P_EXP_DATE_FROM: "",
      P_EXP_DATE_TO: "",
      P_EXPIRED_STATUS: ""      ,
      P_STOCK_DATE: "",
      P_PARTNER_TYPE: "" 
    },
  
    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    this.getListCodes();
    this.getPartnerTypeList();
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
      return this.windowHeight * 0.7 ;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    },
    headers() {
      return [  
                    {dataField: 'PARTNER_NAME',caption: this.$t('consignor'), allowEditing: false}, 
                    {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false}, 
                    {dataField: 'RO_DATE2',caption: this.$t('ro_date'), allowEditing: false}, 
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false}, 
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name') , allowEditing: false },     
                    {dataField: 'WEIGHT_UNIT',caption: this.$t('w/cnt'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },   
                    {dataField: 'P_COUNT',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },        
                    {dataField: 'QTY',caption: this.$t('Qty_Kg'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },  
                    {dataField: 'EXPIRE_DATE2',caption: this.$t('expired_date'), allowEditing: false },     
                    {dataField: 'MANUFACT_DATE2',caption: this.$t('manufact_date'), allowEditing: false},        
                    {dataField: 'REMARK',caption: this.$t('Remark'), allowEditing: false }                   
                                                                                
                  ];
    },

  },
  methods: {
    async getPartnerTypeList() {
      this.dataList.lstPartnerType = await this._getCommonCodePar('CODC0010', '1');
      this.dataList.lstPartnerType.unshift({CODE: '', NAME: this.$t('all')});
    },

    onRowPrepared(e) {      
      if(e.rowType === "data") {
        if(e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFECD9";
        }
      }
    },

      onCellPreparedGrid02(e) {            

      if(e.rowType === "data") { 
        
        if (e.column.dataField == "EXPIRE_RATE")
        {
         let status = e.data.EXPIRED_STATUS;                
         if (status == "1")
         {
           e.cellElement.bgColor = "#FF0000"
         }
         else if (status == "2")
         {
           e.cellElement.bgColor = "#FF9900"
         }   
         else if (status == "3")
         {
           e.cellElement.bgColor = "#FFFF00"
         }   
         else if (status == "4")
         {
           e.cellElement.bgColor = "#6AA84F"
         }      
         } 
      }  
    },

    onAfterLoad()
    {
      this.returnRows = this.$refs.grdDetail01.getDataSource().length;
    },
    onCellDbClick(_event) { 

        this.$refs.refFormDetail.modelSearch1.P_ITEM_NAME  = _event.data.ITEM_NAME;                     
        this.$refs.refFormDetail.modelSearch1.P_WEIGHT_UNIT = _event.data.WEIGHT_UNIT ; 
        this.$refs.refFormDetail.modelSearch1.P_TLG_IT_ITEM_PK = _event.data.TLG_IT_ITEM_PK; 
        this.$refs.refFormDetail.modelSearch1.P_RO_NO    = _event.data.RO_NO; 
        this.$refs.refFormDetail.modelSearch1.P_EXPIRE_DATE = _event.data.EXPIRE_DATE ; 
        this.$refs.refFormDetail.dialogIsShow = true;
                
    },   
    onClickLabel(obj){
      if(this.isPopYN)
      {
        return
      }
      switch(obj){
        case 'CUSTOMER01':
        case 'CUSTOMER02':
          this.CustomerType = obj;
          this.$refs.delitoDialog.dialogIsShow = true;
          break;    
      }
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch1":
          //  if (!this._hasValue(this.modelSearch1.P_CONSIGNOR_PK))
          // {
          //   this.showNotification(
          //         "danger",
          //         this.$t("please_select_one_consignor"),
          //         "",
          //         4000
          //       );
          //   return;
          // }
          this.$refs.grdDetail01.loadData();        
          break;        
        case "btnSearch2":
          this.$refs.grdDetail02.loadData();        
          break;                                     
        case "btnAgreeCF":    
          if (this.objClick == "btnSave") {
            this.$refs.grdDetail01.saveData();          
          } else if (this.objClick == "btnDelete") {
            this.$refs.grdDetail01.deleteRows2();
          } 
          
          break;        
      }
    },

    onChangeField(obj) {
      switch (obj) {   
        case "lstCompany1":
          this.LG_SEL_WMS_BIZ([
            this.modelSearch1.P_TCO_COMPANY_PK
          ]);
          break; 
        case "lstBizCenter1":
          this.LG_GET_STORAGE_COMM2([
            this.modelSearch1.P_TCO_COMPANY_PK, this.modelSearch1.P_TAC_ABPL_PK
          ]);
          break;          
      }
    },

  /*NOTE: */
   
    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany1.length > 0) {
        this.modelSearch1.P_TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];        
        //this.modelSearch1.P_TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"]; 
      }
      this.onChangeField("lstCompany1");
    },
    /*NOTE: */
    async LG_SEL_WMS_BIZ(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_WMS_BIZ",
        para: _param,
      };
      this.dataList.lstBizCenter1 = await this._dsoCall(dso, "select", false);
      
      if (this.dataList.lstBizCenter1.length > 0) {
        this.modelSearch1.P_TAC_ABPL_PK = this.dataList.lstBizCenter1[0]["PK"];        
      }    
      this.onChangeField("lstBizCenter1");
    },
     /*NOTE: */
    async LG_GET_STORAGE_COMM2(_param) {
      const dso = {
        type: "list",
        selpro: "LG_GET_STORAGE_COMM2",
        para: _param,
      };
      this.dataList.lstStorage1 = await this._dsoCall(dso, "select", false);
      this.dataList.lstStorage1.unshift({ PK: "", TEXT: "All" });
      if (this.dataList.lstStorage1.length > 0) {
        this.modelSearch1.P_TLG_IN_STORAGE_PK = this.dataList.lstStorage1[0]["PK"];        
      }    
      //this.$refs.grdDetail01.reRender(); 
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['CS0035'],  this.user.TCO_COMPANY_PK  );
      this.dataList.lstExpiredStatus = lstCommoncode[0];     
      this.dataList.lstExpiredStatus.unshift({ CODE: "", NAME: "" });          
    },
    /*NOTE: */
    onPopup(obj){    
      this.objClick = obj;
      switch(obj){        
        case 'CUSTOMER01':     
        case 'CUSTOMER02':          
          this.$refs.delitoDialog.dialogIsShow = true;
          break;      
      }
    },
    callBackData(item) {      
      if(item){    
        if (this.objClick == 'CUSTOMER01')
        {
          this.modelSearch1.P_CONSIGNOR_PK = item.PK;
          this.modelSearch1.P_CONSIGNOR = item.PARTNER_ID+" - "+item.PARTNER_NAME; 
          this.modelSearch1.P_PARTNER_TYPE = item.PARTNER_TYPE;                          
        }   
        else if (this.objClick == 'CUSTOMER02')
        {
          this.modelSearch2.P_CONSIGNOR_PK = item.PK;
          this.modelSearch2.P_CONSIGNOR = item.PARTNER_ID+" - "+item.PARTNER_NAME; 
          this.modelSearch2.P_PARTNER_TYPE = item.PARTNER_TYPE;                          
        }       
      }
    },

    onClearData(obj)
    {    
      switch (obj){
        case 'CUSTOMER01':
          this.modelSearch1.P_CONSIGNOR = "";
          this.modelSearch1.P_CONSIGNOR_PK = "";        
        break;
        case 'CUSTOMER02':
          this.modelSearch2.P_CONSIGNOR = "";
          this.modelSearch2.P_CONSIGNOR_PK = "";        
        break;
      }  
       
    },

     async onReport1(report_ext) {
       if (!this._hasValue(this.modelSearch1.P_CONSIGNOR_PK))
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
          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch1.P_CONSIGNOR,
                          this.modelSearch1.P_CONSIGNOR_PK,
                          this.modelSearch1.P_EXP_DATE_FROM,
                          this.modelSearch1.P_EXP_DATE_TO,
                          this.modelSearch1.P_RO_NO,                                                                       
                          this.modelSearch1.P_ITEM_SEARCH ,
                          this.modelSearch1.P_PARTNER_TYPE                      
        ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";  
        let report_name_ext = report_ext;                
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/80/rpt_CS80101_01.xlsx"; 
            report_name = "rpt_CS80101_01." + report_name_ext; 


            excel = [
              //sheet1
              {
                sheet: 1,               
                insertRange: [
                  {range: "A1:T3",proc: "CW_RPT_BUSPLACE_INFO",params: [this.modelSearch1.P_TAC_ABPL_PK],imageColumns: ["COM_PIC"]}, //header
                  { range: "A4:T7", proc: "CW_RPT_CS80101_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 10, proc: "CW_RPT_CS80101_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"], subStyle: { font : {   bold: true   } , fill: {
                                        type: 'pattern',
                                        pattern:'solid',
                                        fgColor : { argb: 'FFE599'},
                                        bgColor : { argb: 'FFE599'}
                                      } }  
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

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel), convert: report_name_ext  } }  );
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
     async onReport2(report_ext) {
       if (!this._hasValue(this.modelSearch2.P_CONSIGNOR_PK))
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
                          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch2.P_CONSIGNOR,
                          this.modelSearch2.P_CONSIGNOR_PK,
                          this.modelSearch2.P_EXP_DATE_FROM,
                          this.modelSearch2.P_EXP_DATE_TO,
                          this.modelSearch2.P_RO_NO,                                                                       
                          this.modelSearch2.P_ITEM_SEARCH,
                          this.modelSearch2.P_EXPIRED_STATUS,
                          this.modelSearch2.P_STOCK_DATE,
                          this.modelSearch1.P_PARTNER_TYPE
        ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";  
        let report_name_ext = report_ext;                
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/80/rpt_CS80101_02.xlsx"; 
            report_name = "rpt_CS80101_02." + report_name_ext; 

            excel = [
              //sheet1
              {
                sheet: 1,               
                insertRange: [
                  {range: "A1:T3",proc: "CW_RPT_BUSPLACE_INFO",params: [this.modelSearch1.P_TAC_ABPL_PK],imageColumns: ["COM_PIC"]}, //header
                  { range: "A4:T7", proc: "CW_RPT_CS80101_02_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 10, proc: "CW_RPT_CS80101_02_2_V2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"], subStyle: { font : {   bold: true   } , fill: {
                                        type: 'pattern',
                                        pattern:'solid',
                                        fgColor : { argb: 'FFE599'},
                                        bgColor : { argb: 'FFE599'}
                                      } }  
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

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel), convert: report_name_ext  } }  );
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
