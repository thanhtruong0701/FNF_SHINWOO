<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <v-row  no-gutters class="my-1"  >
      <v-col cols="12">
        <v-row  no-gutters class="px-1 py-1" >
          <v-col cols = "3" class="px-1 py-1">
            <v-select
              dense
              outlined
              hide-details
              :rules="validationRule.require"
              item-value="PK"
              item-text="TEXT"
              :label="$t('biz_place')"
              :items="bizPlaceList"
              v-model="lstBizPlace"
              @change="onChangeBizPlace"
            ></v-select>
          </v-col>
          <v-col cols="12" lg="3" class="px-1 py-1">
            <v-text-field clearable dense hide-details outlined  :label="$t('code_name')" v-model="txtPartnerCode" @keypress.enter="onSearchMaster"></v-text-field>
          </v-col>
          <v-col cols="12" lg="4" class="pl-1"  >
            <v-btn icon tile color="currentTheme"  @click="onSearchMaster">
              <v-icon>mdi-magnify</v-icon>
            </v-btn>
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                    <v-btn icon tile :color="currentTheme" @click="onViewEinvoiceM" v-on="on">
                          <v-icon>mdi-feature-search-outline</v-icon>
                    </v-btn>
              </template>
              <span>{{ $t("view_einvoice") }}</span>
            </v-tooltip>
          </v-col>
        </v-row>
        <v-row  no-gutters class="px-1 py-1" >
          <v-col cols="1" class="px-1 py-1">
            <datePicker
              outlined
              :label="$t('month')"
              :type="'month'"
              @returnValue="month = $event"
            ></datePicker>
          </v-col>
          <v-col cols="3" class="px-1 py-1">
            <v-row  justify="space-between" no-gutters>
                  <v-col md="6">
                    <datePicker
                      outlined
                      :inputValue="from_date"
                      :label="$t('from')"
                      :defaultType="'startOfMonth'"
                      @returnValue="from_date = $event"
                    ></datePicker>
                  </v-col>
                <v-col md="6" class="pl-2">
                  <datePicker
                    outlined
                    :inputValue="to_date"
                    :label="$t('to')"
                    :defaultType="'endOfMonth'"
                    @returnValue="to_date = $event"
                  ></datePicker>
                </v-col>
              </v-row>
          </v-col>
          <v-col lg="2" cols="12"  class="px-1 py-1">
                <v-select dense cache-items hide-details outlined item-value="CODE" item-text="NAME" :label="$t('serial_no')" :items="serialNoList" v-model="lstSerial_No"></v-select>
          </v-col>
          <v-col lg="2" cols="12"  class="px-1 py-1" v-show="false">
                <v-select dense cache-items hide-details outlined item-value="CODE" item-text="NAME" :label="$t('form_no')" :items="fromNoList" v-model="lstFrom_No"></v-select>
          </v-col>
          <v-col lg="2" cols="12"  class="px-1 py-1" >
                <v-select dense cache-items hide-details outlined item-value="CODE" item-text="NAME" :label="$t('invoice_type')" :items="invoiceTypeList" v-model="lstInvoiceType"></v-select>
          </v-col>
          <v-col lg="2" cols="12" class="px-1 py-1" >
              <v-select dense cache-items hide-details outlined item-value="CODE" item-text="NAME" :label="$t('ei_status')" :items="eiStatusList" v-model="lstEiStatus"></v-select>
          </v-col>
        </v-row>
        <v-row  no-gutters >
          <v-col cols='12' >
            <DataGridView column-resizing-mode="widget" 
              ref="grdMaster" 
              :auto_load="false"
              select_mode="Multiple"
              :max_height="this.limitHeight" 
              :header="this.headerGrid" 
              @selection-changed="selectionChanged"
              @onSelectionChanged="selectionDataChanged"
              sel_procedure="AC_SEL_6060068_LIST_NO_CACHE"
              @cellClick="OncellClickGridLeft"
              @cellDblClick="OnViewEinvoice"
              :filter_paras="[
                              this.selectedCompanyFrom,
                              this.user.PK,
                              this.lstBizPlace, 
                              this.from_date,
                              this.to_date,
                              this.lstInvoiceType,
                              this.lstEiStatus,
                              this.lstFrom_No,
                              this.lstSerial_No
                              ]" 
              :update_paras="[]" 
            />
          </v-col>
        </v-row>
        <v-row  no-gutters class="px-1 py-1" >
          <v-col cols="12" lg="12" class="pl-1">
            
          </v-col>
        </v-row>
        <v-row  no-gutters  class="px-1 py-1">
          <v-col cols='12'>
            <DataGridView column-resizing-mode="widget" 
              ref="grdDetails" 
              :auto_load="false"
              select_mode="Single"
              :max_height="this.limitHeight" 
              :header="this.detailsGrid" 
              sel_procedure="AC_SEL_6060068_CRCAD_DO"
              upd_procedure="" 
              :filter_paras="[this.txtMasterPK]" 
              :update_paras="[]" 
            />
          </v-col>
        </v-row>
      </v-col>
     </v-row>
    <v-dialog v-model="mdiCheatSheetDialog">
      <v-card>
        <iframe style="width: 100%" height="900px" src="http://e-invoice.genuwinsolution.com/e-invoice/einvquery.gw?code=/29o3LN6bG4="></iframe>
      </v-card>
    </v-dialog>
    <view-popup-einvoice-dialog ref="ViewPopupEinvoiceDialog" ></view-popup-einvoice-dialog>
  </v-container>  
</template> 
<script>

  import CommonCode from '@/components/part/sy/co/syco001_common_code';

  import Swal from 'sweetalert2/dist/sweetalert2.js'
  import 'sweetalert2/src/sweetalert2.scss'


  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      CommonCode,
      ViewPopupEinvoiceDialog: () => import("@/pages/60/60/6060069_popup"),
       datePicker: ()  => import("@/components/control/DatePicker"),
    
    },

    data: () => ({
      companyListDialog: [],
      selectedCompanyFrom: null,
      selectedCopyMasterId:"",
      overWriteYN:'N',
      copyResult:"",
      selectedCompanyDetail: 'ALL',
      txtPartnerCode:'',
      txtPartnerPk:'',
      searchDetailCode:'',
      selectedMasterCode:[],
      filterDatas: [{ col: 'USE_YN', val:'Y' } ],
      selectedUse_YN:'Y',
      copyToDialog: false,
      mastercode: '',
      month:'',
      from_date:'',
      to_date:'',
      headerDetailModel:null,
      bizPlaceList: [],
      lstBizPlace: "",
      lstFrom_No:'',
      lstSerial_No:'',
      serialNoList:[],
      headerGrid:[],
      detailsGrid:[] ,
      txtMasterPK:'',
      lstMasterPK:'',
      selectedItemKeys: [],
      fromNoList:[],
      invoiceTypeList:[],
      lstInvoiceType:'',
      eiStatusList:[],
      lstEiStatus:'',
      mdiCheatSheetDialog: false,
      

    }),

    watch: {
      selectedUse_YN(value) {
        this.filterDatas= [{ col: 'USE_YN', val: value } ];
        this.$nextTick( () => {
          this.$refs.detailPanel.filterResult();
        } );
      },
      month(val) {
        if (val) {
          this.from_date = val + "01";
          this.to_date = val + this._maxDateOfMonth(val);
        }
      }
    },

    created() {
      this.selectedCompanyFrom= this.user.TCO_COMPANY_PK;
      this.getCompanyList();
      this.itemInfoHeader();
      console.log(this.user);
    },

     

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      heightMaster() { return this.windowHeight * 0.41 },
      heightDetail() { return this.windowHeight * 0.41 },
      widthButton(){ return this.windowWidth *0.4 },
      set: function(newval){
        return newval;
      },
      limitHeight() {
        return this.windowHeight *0.38;
      },
    },

    mounted() {
    },

    filters: {
      formatOrg(value, orgList) {
        let text = ''
        const found = orgList.find(item => item.PK === value)
        if(found) {
          text = found.TEXT.replace(/\./g, '')
        }
        return text
      }
    },

    methods: {
      async getCompanyList() {

        const dso_company_list = {
                        type: 'list',
                        selpro: 'LG_SEL_CS10070_03_NOCACHE',
                        para: [this.user.PK]
                          }
        const result = await this._dsoCall(dso_company_list, "select", false);
        if(result.length > 0)
        {
          this.txtPartnerCode = result[0].PARTNER_ID + "-" + result[0].PARTNER_NAME;
          this.txtPartnerPk = result[0].TCO_BUSPARTNER_PK;
        } 

        const dso_bizplace_list = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_V2',
                        para: [this.selectedCompanyFrom, this.user.PK]
                          }
        this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false);
        if(this.bizPlaceList.length > 0)
        {
          this.lstBizPlace = this.bizPlaceList[0].PK;
        }
        const dso_from_no = {
              type: 'list',
              selpro: 'AC_FORM_NO_EI_V2',
              para: [this.selectedCompanyFrom, this.lstBizPlace]
        }
        this.fromNoList = await this._dsoCall(dso_from_no, 'select', false)
        if(this.fromNoList.length > 0)
        {
          this.lstFrom_No = this.fromNoList[0].CODE
        }
        
        
          
        const dso_serial_no = {
              type: 'list',
              selpro: 'AC_SERIAL_NO_EI_V2',
              para: [this.selectedCompanyFrom, this.lstBizPlace]
        }
        this.serialNoList = await this._dsoCall(dso_serial_no, 'select', false)
        if(this.serialNoList.length > 0)
        {
          this.lstSerial_No = this.serialNoList[0].CODE
        }
        

        const parentCodes = ["ACEI0010","ACEI0020"]
        const results = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK)
        if(results.length) {
            this.eiStatusList = results[0]  //ACEI0010
            this.eiStatusList.unshift({ CODE: 'ALL', NAME: this.$t('all_select') }) 
            this.lstEiStatus = this.eiStatusList[0].CODE;

            this.invoiceTypeList = results[1] //ACEI0020
            this.lstInvoiceType = this.invoiceTypeList[0].CODE;                      
         }
      },     
      
      onSearchMaster() {
        this.$refs.grdMaster.loadData();
      },
      onSearchDetail() {
        this.$refs.grdDetails.loadData();
      },

      async onChangeBizPlace()
      {
        this.fromNoList = [];
        const dso_from_no = {
              type: 'list',
              selpro: 'AC_FORM_NO_EI_V2',
              para: [this.selectedCompanyFrom, this.lstBizPlace]
        }
        this.fromNoList = await this._dsoCall(dso_from_no, 'select', false)
        if(this.fromNoList.length > 0)
        {
          this.lstFrom_No = this.fromNoList[0].CODE
        }
        
        
        this.serialNoList = [];  
        const dso_serial_no = {
              type: 'list',
              selpro: 'AC_SERIAL_NO_EI_V2',
              para: [this.selectedCompanyFrom, this.lstBizPlace]
        }
        this.serialNoList = await this._dsoCall(dso_serial_no, 'select', false)
        if( this.serialNoList.length >0)
        {
          this.lstSerial_No = this.serialNoList[0].CODE  
        }
        
      },
      itemInfoHeader() {
      const self = this;
      this.headerGrid = [
            {
              dataField: "STT",
              caption: this.$t("NO"),
              width: "30",
            },
            {
              dataField: "COLLECTION_CD",
              caption: this.$t("collection_cd"),
              width: "80",
            },
            {
              dataField: "FORM_NO",
              caption: this.$t("form_no"),
              width: "100",
              cssClass: "cell-align-center",
            },
            {
              dataField: "SERIAL_NO",
              caption: this.$t("serial_no"),
              width: "80",
              cssClass: "cell-align-center",
            },
            {
              dataField: "INVOICE_DATE",
              caption: this.$t("invoice_date"),
              width: "80",
              cssClass: "cell-align-center",
              dataType: "date",
            },
            {
              dataField: "INVOICE_NO",
              caption: this.$t("invoice_no"),
              width: "80",
              cssClass: "cell-align-center",
            },
            {
              dataField: "TOT_NET_BK_AMT",
              caption: this.$t("tot_net_bk_amt"),
              width: "120",
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, 0)}`;
              },
            },
            {
              dataField: "TOT_VAT_BK_AMT",
              width: "120",
              caption: this.$t("tot_vat_bk_amt"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, 0)}`;
              },
            },
            {
              dataField: "TOTAL_AMT",
              width: "120",
              caption: this.$t("total_amt"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, 0)}`;
              },
            },
            {
              dataField: "SELLEMEN_CYCLE",
              caption: this.$t("sellemen_cycle"),
              width: "100"
            },
            {
              dataField: "YYYYMM",// AC_NM 
              caption: this.$t("month"),
              width: "80",
              cssClass: "cell-align-center",
              dataType: "month",
            },
            {
              dataField: "URL",
              caption: this.$t("URL"),
              width: "250",
              dataType: "link",
            },
            // {
            //   dataField: "INVOICE_TYPE",
            //   caption: this.$t("invoice_type"),
            //   width: "100",
            //   cssClass: "cell-align-center",
            // },
            {
              dataField: "INVOICE_STATUS",
              caption: this.$t("invoice_status"),
              width: "100",
              cssClass: "cell-align-center",
            },
            {
              dataField: "DUE_DATE",
              caption: this.$t("due_date"),
              width: "100",
              cssClass: "cell-align-center",
              dataType: "date",
            },
            {
              dataField: "PAYMENT_DATE",
              caption: this.$t("payment_date"),
              width: "100",
              cssClass: "cell-align-center",
              dataType: "date",
            },
            {
              dataField: "PAYMENT_AMOUNT",
              caption: this.$t("payment_amount"),
              width: "100",
              cssClass: "cell-align-right",
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, 0)}`;
              },
            },
            {
              dataField: "BALANCE_AMOUNT",
              caption: this.$t("balance_amount"),
              width: "100",
              cssClass: "cell-align-right",
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, 0)}`;
              },
            }
          ];
        this.detailsGrid = [
          {
            dataField: "NUM",
            caption: this.$t("num"),
            width: "50",
          },
          {
            dataField: "ITEM_CODE",// AC_NM 
            caption: this.$t("item_code"),
            width: "100"
          },
          {
            dataField: "ITEM_NAME",
            caption: this.$t("item_name"),
            width: "200"
          },
          {
            dataField: "ITEM_LNAME",
            caption: this.$t("item_lname"),
            width: "0"
          },
          {
            dataField: "UOM",
            caption: this.$t("uom"),
            width: "50",
          },
          {
            dataField: "QTY",
            caption: this.$t("qty"),
            width: "100",
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 2)}`;
            },
           
          },
          {
            dataField: "U_PRICE",
            caption: this.$t("u_price"),
            width: "100",
              customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
          },
          {
            dataField: "NET_BK_AMT",
            caption: this.$t("net_bk_amt"),
            width: "120",
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            
          }
        ];
    },
    OncellClickGridLeft(e) {
      console.log(e);
      this.txtMasterPK =  e.data.PK;
      this.onSearchDetail();
    },
   
    selectionChanged(data) {
      this.selectedItemKeys = data.selectedRowKeys;
    },
     selectionDataChanged({ selectedRowsData }) {
        this.selectedItemKeys = selectedRowsData;
    },
    async onViewEinvoiceM() {
        console.log(this.selectedItemKeys);
        if(this.selectedItemKeys.length > 0)
        {
          window.open(this.selectedItemKeys[0].URL);
        }
        
      },
    async onCancel()
    {
        this.lstMasterPK = "";
        for ( let i = 0; i< this.selectedItemKeys.length; i++ )
        {
          this.lstMasterPK += this.selectedItemKeys[i].TLG_CS_DEBITNOTE_M_PK + ",";
        }
        const dso = {
              type: "process",
              updpro: "AC_PRO_6060069_DEBITNOTE_C",
              para: [this.lstMasterPK,this.lstFrom_No,this.lstSerial_No,this.txtPartnerCode]
        };
        const result = await this._dsoCall(dso, "process", true);
        if(result.length> 0)
        {
              this.onSearchMaster();
        }   
      },
      viewPopupE()
      {
        this.$refs.ViewPopupEinvoiceDialog.dialogIsShow = true;
      },
      OnViewEinvoice(e)
      {
          console.log(e.row.URL);
          if(e.row.rowType === 'data')
          {
            //open.watch('http://e-invoice.genuwinsolution.com/e-invoice/einvquery.gw?code=/29o3LN6bG4=');
            //let routeData = this.$router.resolve({name: 'routeName', query: {data: "someData"}});
            window.open(e.row.data.URL);
          }
   
      }
    }
  }
</script>
