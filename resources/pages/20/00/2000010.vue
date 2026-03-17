<template>
<v-container fluid class="px-0 pt-0">
  <v-row align="center" justify="space-between" no-gutters v-show="true">
    <v-col md="4" class="pa-1 py-0">
      <v-card class="pa-1 py-0" outlined tile :height="heightLeft">
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="7" class="px-2 py-1">
            <BaseInput :label="$t('customer')" v-model="txtCustomer" />
          </v-col>
          <v-col md="1" class="px-2 py-1">
            <BaseCheckbox :label="$t('all')" v-model="chkSaved" true-value="Y" false-value="N" />
          </v-col>

          <v-col md="4" class="px-2 py-1" align="right">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch('grdCustomer')" />
            </v-row>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="12" class="py-1">
            <DataGridView column-resizing-mode="widget" ref="grdCustomer" sel_procedure="LG_SEL_2000010_1" upd_procedure="" select_mode="Single" :auto_load="false" :max_height="heightGrdUser" @cellClick="onCellCickgrdCustomer" :filter_paras="[txtCustomer, chkSaved]" :update_paras="[]" :header="headerSearch" />
          </v-col>
        </v-row>

      </v-card>
    </v-col>
    <v-col md="8" class="pa-1">
      <v-card class="pa-1 py-0" outlined tile :height="heightLeft">
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="8" class="px-2 py-1" align="right">
            <v-row justify="end" class="mr-1">
              <i> <b>{{lbCopy}}</b> </i>
            </v-row>
          </v-col>
          <v-col md="4" class="px-2 py-1" align="right">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="copy" :btn_text="$t('copy')" :disabled="isProcessing" @onclick="onCopy()" />
              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onSavKPX()" />
            </v-row>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pl-2 pr-2">
          <v-card class="pt-0" width="100%" color="#D3D3D3">
            <v-row align="center" justify="space-between" class="pt-0">
              <v-col cols="12" class="pl-5 pt-0">
                <i> <b>{{$t('delivery_info')}}</b> </i>
              </v-col>
            </v-row>
          </v-card>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-2">
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('deli_to_id')" v-model="modelMaster.TXTDELITOCODE" readonly />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseInput :label="$t('deli_to_name')" v-model="modelMaster.TXTDELITONAME" readonly>
              <template v-slot:append>
                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER01')" />
                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER01')" />
              </template>
            </BaseInput>
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('bill_to_id')" v-model="modelMaster.TXTBILLTOCODE" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseInput :label="$t('bill_to_name')" v-model="modelMaster.TXTBILLTONAME">
              <template v-slot:append>
                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER02')" readonly />
                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER02')" readonly />
              </template>
            </BaseInput>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('deli_method')" v-model="modelMaster.LSTDELIMETHOD" :lstData="dataList.LSTDELIMETHOD" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('deli_term')" v-model="modelMaster.LSTDELITERM" :lstData="dataList.LSTDELITERM" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseInput :label="$t('deli_coc')" v-model="modelMaster.TXTDELILOC" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('ex_nation')" v-model="modelMaster.LSTEXNATION" :lstData="dataList.LSTEXNATION" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('dest_nation')" v-model="modelMaster.LSTDESTNATION" :lstData="dataList.LSTDESTNATION" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">

          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('ex_port')" v-model="modelMaster.LSTEXPORT" :lstData="dataList.LSTEXPORT" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('dest_port')" v-model="modelMaster.LSTDESTPORT" :lstData="dataList.LSTDESTPORT" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">

          </v-col>
        </v-row>

        <v-row align="center" justify="space-between" class="pl-2 pr-2">
          <v-card class="pt-0" width="100%" color="#D3D3D3">
            <v-row align="center" justify="space-between" class="pt-0">
              <v-col cols="12" class="pl-5 pt-0">
                <i> <b>{{$t('sales_term_info')}}</b> </i>
              </v-col>
            </v-row>
          </v-card>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-2">
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('order_type')" v-model="modelMaster.LSTORDTYPE" :lstData="dataList.LSTORDTYPE" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('discount_rate')" v-model="modelMaster.LSTPRICETYPE" :lstData="dataList.LSTPRICETYPE" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('discount_rate')" v-model="modelMaster.LSTDISCOUNTRATE" :lstData="dataList.LSTDISCOUNTRATE" item-text="NAME" item-value="CODE" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('payment_method')" v-model="modelMaster.LSTPAYFORM" :lstData="dataList.LSTPAYFORM" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('bus_type')" v-model="modelMaster.LSTBUSSINESS_TYPE" :lstData="dataList.LSTBUSSINESS_TYPE" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('currency')" v-model="modelMaster.LSTCURRENCY" :lstData="dataList.LSTCURRENCY" item-text="NAME" item-value="CODE" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('tax_rate')" v-model="modelMaster.LSTTAXRATE" :lstData="dataList.LSTTAXRATE" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('payment_term')" v-model="modelMaster.LSTPAYTERM" :lstData="dataList.LSTPAYTERM" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseInput :label="$t('dua_date_setting')" v-model="modelMaster.TXTDUADATESETTING" v-if="typeSite == 'KPX'" />
          </v-col>
        </v-row>

        <v-row align="center" justify="space-between" class="pl-2 pr-2">
          <v-card class="pt-0" width="100%" color="#D3D3D3">
            <v-row align="center" justify="space-between" class="pt-0">
              <v-col cols="12" class="pl-5 pt-0">
                <i> <b>{{$t('extension_info')}}</b> </i>
              </v-col>
            </v-row>
          </v-card>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-2">
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('priority')" v-model="modelMaster.LSTORDPRIORITY" :lstData="dataList.LSTORDPRIORITY" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
          </v-col>
          <v-col md="4" class="pt-0">
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('prod_type')" v-model="modelMaster.LSTSALETYPE" :lstData="dataList.LSTSALETYPE" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('sale_team')" v-model="modelMaster.LSTSALETEAM" :lstData="dataList.LSTSALETEAM" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('stock_type')" v-model="modelMaster.LSTSTOCKTYPE" :lstData="dataList.LSTSTOCKTYPE" item-text="NAME" item-value="CODE" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pl-2 pr-2">
          <v-card class="pt-0" width="100%" color="#D3D3D3">
            <v-row align="center" justify="space-between" class="pt-0">
              <v-col cols="12" class="pl-5 pt-0">
                <i> <b>{{$t('number_format')}}</b> </i>
              </v-col>
            </v-row>
          </v-card>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-2">
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('order_qty')" v-model="modelMaster.LSTORDERQTY" :lstData="dataList.LSTORDERQTY" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('unit_price')" v-model="modelMaster.LSTUNITPRICE" :lstData="dataList.LSTUNITPRICE" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('item_amount')" v-model="modelMaster.LSTITEMAMOUNT" :lstData="dataList.LSTITEMAMOUNT" item-text="NAME" item-value="CODE" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('tax_amount')" v-model="modelMaster.LSTTAXAMOUNT" :lstData="dataList.LSTTAXAMOUNT" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('total_amount')" v-model="modelMaster.LSTTOTALAMOUNT" :lstData="dataList.LSTTOTALAMOUNT" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('st_qty')" v-model="modelMaster.LSTSTQTY" :lstData="dataList.LSTSTQTY" item-text="NAME" item-value="CODE" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('ord_unit')" v-model="modelMaster.LSTORDERUNIT" :lstData="dataList.LSTORDERUNIT" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('lot_unit')" v-model="modelMaster.LSTLOTUNIT" :lstData="dataList.LSTLOTUNIT" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('lot_qty')" v-model="modelMaster.LSTLOTQTY" :lstData="dataList.LSTLOTQTY" item-text="NAME" item-value="CODE" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('discount_amt')" v-model="modelMaster.LSTDISCOUNTAMOUNT" :lstData="dataList.LSTDISCOUNTAMOUNT" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
          </v-col>
          <v-col md="4" class="pt-0">
          </v-col>
        </v-row>
      </v-card>
    </v-col>

  </v-row>

  <bussiness-partner-dialog ref="refPartnerDialog" @callBackData="mappingPartner"></bussiness-partner-dialog>
</v-container>
</template>

<script>

export default {
  layout: 'default',
  middleware: 'user',

  components: {
    bussinessPartnerDialog: ()  => import("@/components/dialog/PartnerDialog")

  },

  data: () => ({
    typeSite:"",
    headerSearch: [],
    lstCompany: [],
    lstPartnerType: [],
    dataList: {

      LSTDELIMETHOD: [],
      LSTDELITERM: [],
      LSTEXNATION: [],
      LSTDESTNATION: [],
      LSTEXPORT: [],
      LSTDESTPORT: [],

      LSTORDTYPE: [],
      LSTPRICETYPE: [], 
      LSTDISCOUNTRATE: [], 
      LSTPAYFORM: [], 
      LSTPAYTERM: [], 
      LSTCURRENCY: [], 
      LSTTAXRATE: [], 
      LSTBUSSINESS_TYPE: [],
      LSTORDPRIORITY: [],
      LSTSALETYPE: [],
      LSTSALETEAM: [],
      LSTSTOCKTYPE: [],
      LSTORDERQTY: [],
      LSTUNITPRICE: [],
      LSTITEMAMOUNT: [],
      LSTTAXAMOUNT: [],
      LSTTOTALAMOUNT: [],
      LSTSTQTY: [],
      LSTORDERUNIT: [],
      LSTLOTUNIT: [],
      LSTLOTQTY: [],
      LSTDISCOUNTAMOUNT: [],
    },

    modelMaster: {
      TXTDUADATESETTING: "",
      TXTCUSTPK: "",
      TXTDELITOPK: "",
      TXTDELITOCODE: "",
      TXTDELITONAME: "",

      TXTBILLTOPK: "",
      TXTBILLTOCODE: "",
      TXTBILLTONAME: "",

      LSTDELIMETHOD: "",
      LSTDELITERM: "",

      TXTDELILOCPK: "",
      TXTDELILOC: "",

      LSTEXNATION: "",
      LSTDESTNATION: "",

      LSTEXPORT: "",
      LSTDESTPORT: "",

      LSTORDTYPE: "",
      LSTPRICETYPE: "",

      LSTPAYFORM: "",
      LSTPAYTERM: "",
      LSTCURRENCY: "",

      LSTORDPRIORITY: "",
      LSTTAXRATE: "",

      LSTSALETYPE: "",
      LSTSALETEAM: "",
      LSTSTOCKTYPE: "",

      LSTORDERQTY: "",
      LSTUNITPRICE: "",
      LSTITEMAMOUNT: "",
      LSTTAXAMOUNT: "",
      LSTTOTALAMOUNT: "",

      LSTSTQTY: "",
      LSTORDERUNIT: "",
      LSTLOTUNIT: "",
      LSTLOTQTY: "",

      LSTDISCOUNTAMOUNT: "",

      LSTDISCOUNTRATE: "",
      LSTBUSSINESS_TYPE: "",
    },

    cboCompany: "",
    cboPartnerType: "",
    txtPartnerSearch: "",

    txtCustomer: "",
    chkSaved: "Y",
   
    txtRefresh: 0,
    f_copy: "",
    lbCopy: "",
    objClick: "",
  }),

   async mounted() {
    this.onResize();
    const dso = {
      type: "list",
      selpro: "LG_RPT_BASIC_INFO_3",
      para: [this.user.USER_ID, this.user.TCO_COMPANY_PK],
    };
    const result = await this._dsoCall(dso, "select", false);
    if (result.length > 0) {
			if (result[0].PARTNER_NAME.indexOf('LOTTE GLOBAL LOGISTICS') == 13) {
				this.typeSite = "LGL"
			};
      if (result[0].PARTNER_NAME.indexOf('KPX') == 0) {
        this.typeSite = "KPX"
      };
      if (result[0].PARTNER_NAME.indexOf('OT MOTOR') == 0) {
        this.typeSite = "OT MOTOR"
      };
      if (result[0].PARTNER_NAME.indexOf('ILSHIN') > -1) {
        this.typeSite = "ILSHIN"
      };
      if (result[0].PARTNER_NAME.indexOf('WEBCASH GENUWIN') > -1) {
        this.typeSite = "WEBCASH"
      };
      if (result[0].PARTNER_NAME.indexOf('SAMBU') == 13) {
        this.typeSite = "SAMBU"
      };
    }
  },

 created() {
    /*TODO: */
    this.dataList.LSTSALETEAM = [{CODE: "1", NAME: "1"}, {CODE: "2", NAME: "2"}, {CODE: "3", NAME: "3"}, {CODE: "4", NAME: "4"}, {CODE: "5", NAME: "5"}, {CODE: "6", NAME: "6"}];
    this.dataList.LSTBUSSINESS_TYPE = [{CODE: "DOMESTIC", NAME: "DOMESTIC"}, {CODE: "OVERSEA", NAME: "OVER SEA"}];
    this.dataList.LSTORDERQTY = [{CODE: "-2", NAME: "###,###,#00"}, {CODE: "-1", NAME: "###,###,##0"}, {CODE: "0", NAME: "###,###"}, {CODE: "1", NAME: "###,###.0"}, {CODE: "2", NAME: "###,###.00"}, {CODE: "3", NAME: "###,###.000"}, {CODE: "4", NAME: "###,###.0000"}, {CODE: "5", NAME: "###,###.00000"}, {CODE: "6", NAME: "###,###.000000"}, {CODE: "7", NAME: "###,###.0000000"}, {CODE: "8", NAME: "###,###.00000000"}, {CODE: "9", NAME: "###,###.000000000"}];
    
    this.dataList.LSTUNITPRICE = [...this.dataList.LSTORDERQTY];
    this.dataList.LSTITEMAMOUNT = [...this.dataList.LSTORDERQTY];
    this.dataList.LSTTAXAMOUNT = [...this.dataList.LSTORDERQTY];
    this.dataList.LSTTOTALAMOUNT = [...this.dataList.LSTORDERQTY];
		this.dataList.LSTDISCOUNTAMOUNT = [...this.dataList.LSTORDERQTY];

    this.dataList.LSTSTQTY = [...this.dataList.LSTORDERQTY];
    this.dataList.LSTORDERUNIT = [...this.dataList.LSTORDERQTY];
    this.dataList.LSTLOTUNIT = [...this.dataList.LSTORDERQTY];
    this.dataList.LSTLOTQTY = [...this.dataList.LSTORDERQTY];
    
    this.LSTORDERQTY = "0" ;
    this.LSTUNITPRICE = "2";
    this.LSTITEMAMOUNT = "2" ;
    this.LSTTAXAMOUNT = "2" ;
    this.LSTTOTALAMOUNT = "2" ;
		this.LSTDISCOUNTAMOUNT = "2" ;

    this.LSTSTQTY = "0" ;
    this.LSTORDERUNIT = "2";
    this.LSTLOTUNIT = "2" ;
    this.LSTLOTQTY = "2" ;
        

    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    this.getListCodes(); 

    this.onSave();
    this.headerSearch = [  
                      {dataField: 'PARTNER_ID',caption: this.$t('CONSIGNOR_ID'), allowEditing: false }, 
                      {dataField: 'PARTNER_NAME',caption: this.$t('CONSIGNOR_NAME'), allowEditing: false },
                    ]
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdUser() { return this.windowHeight * 0.78 },
    heightGrdMapp() { return this.windowHeight * 0.78 },
    heightLeft() { return this.windowHeight * 0.85  },
  },

  watch: {
    "modelMaster.LSTPAYTERM"(val){
      if (val != null && val != '' & val != undefined) {
        this.reloadPaymentTerm()
      }
    }
  },
  methods: {
    async reloadPaymentTerm() {
      const dso1 = {
        type: "list",
        selpro: "LG_SEL_2000010_2_NOCACHE",
        para: [this.modelMaster.TXTCUSTPK,this.modelMaster.LSTPAYTERM]
      }
      const res1 = await this._dsoCall(dso1, "select", false)
      if(res1) this.modelMaster.TXTDUADATESETTING = res1[0].VALUE_DAYS
    },
    onPopup(obj) {
      this.objClick = obj;
      this.$refs.refPartnerDialog.dialogIsShow = true;     
    },

    mappingPartner(item) {
      if (this.objClick == 'CUSTOMER01')
      {
        this.modelMaster.TXTDELITOPK = item.PK;
        this.modelMaster.TXTDELITOCODE = item.PARTNER_ID;
        this.modelMaster.TXTDELITONAME = item.PARTNER_NAME;
      }

    },

    onCellCickgrdCustomer(e) {  
                if(this.f_copy!="copy")
                {
                    this.modelMaster.TXTCUSTPK = e.data.PK;
                    this.onSave();
                }
                else
                {
                    if(confirm("are you sure to copy for "+e.data.PARTNER_NAME))
                    {
                        this.f_copy="";
                        this.modelMaster.TXTCUSTPK = e.data.PK;
                        this.modelMaster.TXTDELITOPK = e.data.PK;
                        this.modelMaster.TXTDELITOCODE = e.data.PARTNER_ID;
                        this.modelMaster.TXTDELITONAME = e.data.PARTNER_NAME;
                        this.lbCopy="";
                        this.onSave('update');
                    }
                    else
                    {
                        this.lbCopy="";
                        this.f_copy="";
                        //OnSearch('detail');
                    }
                }
    },

    onCopy()
    {        
        this.f_copy = "copy";
        this.lbCopy = "copying.....";
    },

    onAfterLoadGrid(pos)
    {    
      switch(pos)
      {
          case'grdMapp01':
            if (this.txtRefresh == 1)
            {
              this.txtRefresh = 0;
            //  this.$refs.grdEntry01.loadData() ;
            }              
          break;
         
      }
    },
    //============================================
    onSearch(pos)
    {
      switch(pos)
      {
          case'grdCustomer':
              this.$refs.grdCustomer.loadData() ;
          break;
         
        
      }
    },
    onSavKPX(){
      if(this.typeSite == "KPX") this.processDuaDateSetting()
      else this.onSave('update')
    },
    //============================================
    async onSave(type = "select") {
      if (type == "update") {
        if (this.modelMaster.TXTCUSTPK) {
          this.modelMaster._rowstatus = "UPDATE";
        } else {
          this.modelMaster._rowstatus = "INSERT";
        }
      }

      if (type == "delete") {
        this.modelMaster._rowstatus = "DELETE";
      }

      let procedure1 = "LG_SEL_2000010_NOCACHE"
      if(this.typeSite == "KPX") procedure1 = "LG_SEL_2000010_1_NOCACHE"
      const dso = {
        type: "control",
        selpro: procedure1,
        updpro: "LG_UPD_2000010",
        para: [this.modelMaster.TXTCUSTPK],
        elname: [
          "_rowstatus", "TXTCUSTPK", "TXTDELITOPK", "TXTDELITOCODE", "TXTDELITONAME", "TXTBILLTOPK", "TXTBILLTOCODE", "TXTBILLTONAME", "LSTDELIMETHOD", "LSTDELITERM", "TXTDELILOCPK", "TXTDELILOC", "LSTEXNATION", "LSTDESTNATION", "LSTEXPORT", "LSTDESTPORT", "LSTORDTYPE", "LSTPRICETYPE", "LSTPAYFORM", "LSTPAYTERM", "LSTCURRENCY", "LSTORDPRIORITY", "LSTTAXRATE", "LSTSALETYPE", "LSTSALETEAM", "LSTSTOCKTYPE", "LSTORDERQTY", "LSTUNITPRICE", "LSTITEMAMOUNT", "LSTTAXAMOUNT", "LSTTOTALAMOUNT", "LSTSTQTY", "LSTORDERUNIT", "LSTLOTUNIT", "LSTLOTQTY", "LSTDISCOUNTAMOUNT", "LSTDISCOUNTRATE", "LSTBUSSINESS_TYPE" ],
        data: this.modelMaster,
      };
      //"update"
      let row = await this._dsoCall( dso, type == "select" ? "select" : "update", false );
      if (row) {
        // let oldPK =
        this.modelMaster = {
          ...row,
        };
      }
    },
    async processDuaDateSetting(){
      let TCO_BUSPARTNER_PK = this.modelMaster.TXTCUSTPK, PAYMENT_TERM_CODE = this.modelMaster.LSTPAYTERM, VALUE_DAYS = this.modelMaster.TXTDUADATESETTING
      if(TCO_BUSPARTNER_PK == null ||TCO_BUSPARTNER_PK == undefined ||TCO_BUSPARTNER_PK == '' ) {
        this.showNotification("warning", this.$t("please_choose_partner"), '')
        return
      }
      if(PAYMENT_TERM_CODE == null ||PAYMENT_TERM_CODE == undefined ||PAYMENT_TERM_CODE == '' ) {
        this.showNotification("warning", this.$t("please_choose_payment_term"), '')
        return
      }
      const dso1 = {
        type: 'process',
        updpro: 'LG_PRO_2000010_1',
        para: [TCO_BUSPARTNER_PK, PAYMENT_TERM_CODE, VALUE_DAYS],
      }
      const res1 = await this._dsoCall(dso1, 'process', false)
      if(res1) {
        this.onSave('update')
      }
    },
    //============================================
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);
      if (this.lstCompany.length > 0) {
        this.cboCompany = this.lstCompany[0]["PK"];
      }    
    },

    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( 
        ['LGCM0250','LGCM0260','LGCM0210','LGCM0220','LGSA1030','LGCM0100','LGSA1020','LGCM0110','LGSA1040','LGCM0120','IEBS0020','IEBS0021','LGCM0130','LGSA1060', 'LG201002A'],this.user.TCO_COMPANY_PK  );    
      
      this.dataList.LSTDELIMETHOD = lstCommoncode[0];
      this.dataList.LSTDELITERM   = lstCommoncode[1];
      this.dataList.LSTEXNATION   = lstCommoncode[2];
      this.dataList.LSTDESTNATION = lstCommoncode[3];
      this.dataList.LSTSALETYPE   = lstCommoncode[4];
      this.dataList.LSTCURRENCY   = lstCommoncode[5];
      this.dataList.LSTORDTYPE    = lstCommoncode[6];
      this.dataList.LSTPAYFORM    = lstCommoncode[7];
      this.dataList.LSTORDPRIORITY= lstCommoncode[8];
      this.dataList.LSTPAYTERM    = lstCommoncode[9];
      this.dataList.LSTEXPORT     = lstCommoncode[10];
      this.dataList.LSTDESTPORT   = lstCommoncode[11];
      this.dataList.LSTPRICETYPE  = lstCommoncode[12];
      this.dataList.LSTDISCOUNTRATE = lstCommoncode[13];
      this.dataList.LSTTAXRATE = lstCommoncode[14];
      this.dataList.LSTDELIMETHOD.push({CODE:"",NAME:""});
      this.dataList.LSTDELITERM.push({CODE:"",NAME:""});
      this.dataList.LSTEXNATION.push({CODE:"",NAME:""});
      this.dataList.LSTDESTNATION.push({CODE:"",NAME:""});
      this.dataList.LSTSALETYPE.push({CODE:"",NAME:""});
      this.dataList.LSTCURRENCY.push({CODE:"",NAME:""});
      this.dataList.LSTORDTYPE.push({CODE:"",NAME:""});
      this.dataList.LSTPAYFORM.push({CODE:"",NAME:""});
      this.dataList.LSTORDPRIORITY.push({CODE:"",NAME:""});
      this.dataList.LSTPAYTERM.push({CODE:"",NAME:""});
      this.dataList.LSTEXPORT.push({CODE:"",NAME:""});
      this.dataList.LSTDESTPORT.push({CODE:"",NAME:""});
      this.dataList.LSTPRICETYPE.push({CODE:"",NAME:""});
      this.dataList.LSTDISCOUNTRATE.push({CODE:"",NAME:""});
      
      //this.onSearch('grdCustomer');
    }

  }
}
</script>
