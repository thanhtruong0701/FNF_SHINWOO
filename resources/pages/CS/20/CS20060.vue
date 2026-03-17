<template>
  <v-container fluid class="px-0 pt-0" >
    <!-- PHAN TABS SE LAM SAU  -->
    <v-card>
     <v-row  align="center" >
         <v-col cols='12' lg='4' class="pl-4">
            <BaseInput :label="$t('code_name')"  v-model="txtcode_name_search"  @keyPressEnter="On_Click('GRD_LEFT')" />
        </v-col>
        
        <v-col cols='12' lg='4' >
            
        </v-col>
        <v-col cols='12' lg='4' >
             <div class="d-flex justify-end">
                  
                   <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="On_Click('GRD_LEFT')" />
                   <BaseButton icon_type="new" :btn_text="$t('new')"        @onclick="On_Click('NEW')" />
                   <BaseButton icon_type="save" :btn_text="$t('save')"  @onclick="On_Click('SAVE')" />
                   <BaseButton icon_type="delete"  :btn_text="$t('delete')"    @onclick="On_Click('DELETE')" />
            </div>
         </v-col>
      </v-row>

<v-row  align="center" >
  <v-col cols="12">
    <v-card v-resize="onResize">
      <DataGridView 
                  ref="dataGridLeft" 
                  :header="[  {  dataField: 'UOM_CODE',            caption: this.$t('uom_code') , allowEditing: true },
                              {  dataField: 'UOM_NM',       caption: this.$t('uom_nm') , allowEditing: true ,width:120,},
                              {  dataField: 'UOM_LNM',     caption: this.$t('uom_lnm') , allowEditing: true ,width:120,}, 
                              {  dataField: 'UOM_FNM',   caption: this.$t('uom_fnm') , allowEditing: true  ,width:120,},
                              {  dataField: 'MEASURE_TYPE',   caption: this.$t('measure_type') , allowEditing: true  ,width:120,},
                              {  dataField: 'REMARK',   caption: this.$t('description') , allowEditing: true  ,width:120,},
                              {  dataField: 'CNV_RATIO_01',   caption: this.$t('cnv_ratio_01') , allowEditing: true  ,width:120,},
                              {  dataField: 'CNV_UOM_01',   caption: this.$t('cnv_uom_01') , allowEditing: true  ,width:120,},
                              {  dataField: 'CNV_RATIO_02',   caption: this.$t('cnv_ratio_02') , allowEditing: true  ,width:120,},
                              {  dataField: 'CNV_UOM_02',   caption: this.$t('cnv_uom_02') , allowEditing: true  ,width:120,},
                              {  dataField: 'CNV_RATIO_03',   caption: this.$t('cnv_ratio_03') , allowEditing: true  ,width:120,},
                              {  dataField: 'CNV_UOM_03',   caption: this.$t('cnv_uom_03') , allowEditing: true  ,width:120,},
                              {  dataField: 'CNV_RATIO_04',   caption: this.$t('cnv_ratio_04') , allowEditing: true  ,width:120,},
                              {  dataField: 'CNV_UOM_04',   caption: this.$t('cnv_uom_04') , allowEditing: true  ,width:120,},
                              {  dataField: 'CNV_RATIO_05',   caption: this.$t('cnv_ratio_05') , allowEditing: true  ,width:120,},
                              {  dataField: 'CNV_UOM_05',   caption: this.$t('cnv_uom_05') , allowEditing: true  ,width:120,},
                                                                             
                            
                           ]"
                  sel_procedure="CW_SEL_CS20060_1_NOCACHE" 
                  upd_procedure="CW_UPD_CS20060_2" 
                  :update_paras="['PK', 
                                  'UOM_CODE',
                                  'UOM_NM',
                                  'UOM_LNM',
                                  'UOM_FNM',
                                  'MEASURE_TYPE',
                                  'REMARK',
                                  'CNV_RATIO_01',
                                  'CNV_UOM_01',
                                  'CNV_RATIO_02',
                                  'CNV_UOM_02',
                                  'CNV_RATIO_03',
                                  'CNV_UOM_03',
                                  'CNV_UOM_04',
                                  'CNV_UOM_05',
                                  'CNV_RATIO_04',
                                  'CNV_RATIO_05',
                                  'CNV_RATIO'
                                  ]" 
                  :filter_paras="[this.txtcode_name_search, 
                                 
                                   ]" 
                  :max_height="limitHeightLeft" 
                  select_mode="Multiple"
                 
                  @is_process="isProcessing = $event"
                />
     
              
    </v-card>
  </v-col>
</v-row>

</v-card>
<action-confirm v-if="actionDialog" @onCloseDialog="actionDialog = false" @onConfirm="onProcess" :action='actionProcess'></action-confirm>
 <confirm-dialog
      ref="confirmDialog"
      @onConfirm="On_Click('btnAgreeCF')"
    ></confirm-dialog>
</v-container>  
</template> 

<script>

  import moment from "moment";
  import ActionConfirm from '@/components/dialog/ActionConfirmDialog';
  import Swal from 'sweetalert2/dist/sweetalert2.js'
  import 'sweetalert2/src/sweetalert2.scss'

  export default {
    layout: 'default',
    middleware: 'user',

    components: { ActionConfirm },

    data: () => ({
      actionDialog:false,
      actionProcess:'',
      txtcode_name_search :'',
      companyList:[],
      bizList: [],
      selectedBiz: null,
      selectedCompany: 'ALL',
      activeTab: null,
      LST_PK: "",
      yearList:[],
      selectYear: '',
      btn_confirm: true,
      btn_cancel: true,
      btn_sasve: true,
      btn_cancel: true,
      periodList:[],
      selectPeriod:'01',

      currentYear: (new Date()).getFullYear(),

      isClose:false,
      isOpen:false,
      isProcess:false,

      dataList:[],
      selectList:[],
      beforeDataUpdate:[],

    }),

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.getCompanyList();
    
      this.selectYear = (new Date()).getFullYear();
      this.yearList = Array(this.currentYear - (this.currentYear - 15)).fill('').map((v, idx) => (this.currentYear + 10 ) - idx);
      this.getListCodes() 
    },



    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 220 },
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

    watch:{
      selectedCompany(value)
      {
        if(value && this.isProcess== false)
        {
          this.isProcess= true;
        
        }
      },
      selectYear(value)
      {
        if(value && this.isProcess== false)
        {
          this.isProcess= true;
           this.On_Click('GRD_LEFT');
        }
      },
      selectPeriod(value)
      {
        if(value && this.isProcess== false)
        {
          this.isProcess= true;
          this.On_Click('GRD_LEFT');
        }
      }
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
      },
      formatMonthYear(value, fromFormat, toFormat)
      {
        let rtn='';
        if(value)
        {
          let date = moment(String(value), fromFormat);
          rtn= moment(date).format(toFormat);
        }
        return rtn;
      }
    },

    methods: {
        async getCompanyList() 
        {
            const dso = {
              type: 'list',
              selpro: 'SYS_SEL_LIST_COMPANY',
              para: [ this.user.PK ]
            }
            const result = await this._dsoCall(dso, 'select', false)
            if(result) 
            {
              this.companyList = result;
            } else {
              this.companyList = []
            }
        },
        On_Click(obj)     
        {
            this.action_dlg = obj;
            switch(obj)
            { 
                case "GRD_LEFT": 
                    this.$refs.dataGridLeft.loadData();
                break;
                case "SAVE":
                    this.$refs.dataGridLeft.saveData();
                  
                break;    
                case "DELETE": 
                    this.objClick = "btnDelete";
                    this.$refs.confirmDialog.showConfirm(
                      this.$t("do_you_want_delete"),
                      "warning"
                    );
                    
                break;
                case "NEW": 
                      let insertRow = {};
                      insertRow.PK = "";
                      insertRow.UOM_CODE = "";
                      insertRow.UOM_NM = "";
                      insertRow.UOM_LNM = "";
                      insertRow.UOM_FNM = "";
                      insertRow.MEASURE_TYPE = "";
                      insertRow.REMARK = "";
                      insertRow.CNV_RATIO_01 = "";
                      insertRow.CNV_UOM_01 = "";
                      insertRow.CNV_RATIO_02 = "";
                      insertRow.CNV_UOM_02 = "";
                      insertRow.CNV_RATIO_03 = "";
                      insertRow.CNV_UOM_03 = "";
                      insertRow.CNV_RATIO_04 = "";
                      insertRow.CNV_UOM_04 = "";
                      insertRow.CNV_RATIO_05 = "";
                      insertRow.CNV_UOM_05 = "";
                      insertRow.CNV_RATIO = "";
                      this.$refs.dataGridLeft.addRowStruct(insertRow);
                break;
                case "btnAgreeCF":
                     this.$refs.dataGridLeft.deleteRows();
                break;
             }
        }, 
       //------------------------------------------------------------------
        async getListCodes() 
        {
            const dsoBiz = { type: "list", selpro: "LG_SEL_WMS_BIZ", para: [ this.selectedCompany ] }
            const resultBiz = await this._dsoCall(dsoBiz, "select", false);
            this.bizList = resultBiz ? resultBiz : []
           
        },
       
      onSelectionChanged({ selectedRowKeys })
      {
        this.selectList = selectedRowKeys;
      },
      valueChanged(e, colName, rowIndex) {
        const newValue = e.value ? 'Y' : 'N'
        this.changeValue(newValue, colName, rowIndex, true)
      },

      changeValue(value, key, idx, isModified) {
        this.dataList.map((item, index) => {
          if(index === idx) {
            this.$set(item, key, value)
            if(isModified && item.PK && item._rowstatus != 'i') {
              item._rowstatus = "u"
            }
          }
        })
      },

        //===========================================================================================================
        //check change data
        onCellChanging(data)
        {
          this.beforeDataUpdate =  JSON.parse(JSON.stringify(data.oldData));
        },


        onCellChanged(data) {
          let afterUpdateData = data.data;
          let bCheck= JSON.stringify(this.beforeDataUpdate) === JSON.stringify(afterUpdateData) ; // check change data

          if(!bCheck)
          {
            for(let i = 0 ;i < this.dataList.length; i++)
            {
              if(data.data.PK === this.dataList[i].PK && data.data.PK> 0)
              {
                this.dataList[i]._rowstatus = "u";
                break;
              }
            }
          }
          
          this.beforeDataUpdate=[];
        },

        //===========================================================================================================
        //===========================================================================================================

    }
  }
</script>
