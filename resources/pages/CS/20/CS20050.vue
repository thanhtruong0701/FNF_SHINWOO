<template>
  <v-container fluid class="px-0 pt-0" >
    <!-- PHAN TABS SE LAM SAU  -->
    <v-card>
     <v-row  align="center" >
         <v-col cols='12' lg='4' class="pl-4">
            <BaseSelect item-text="TEXT" item-value="PK" :label="$t('company')" :lstData="companyList" v-model="selectedCompany" />
        </v-col>
        <v-col cols='12' lg='4' >
             <BaseSelect item-text="TEXT" item-value="PK" :label="$t('biz_center')" :lstData="bizList" v-model="selectedBiz" />
        </v-col>
        <v-col cols='12' lg='4' >
             <div class="d-flex justify-end">
                   <BaseSelect item-text="TEXT" item-value="PK" :label="$t('year')" :lstData="yearList" v-model="selectYear" />
                   <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="On_Click('GRD_LEFT')" />
                   <BaseButton icon_type="save" :btn_text="$t('save')"  @onclick="On_Click('SAVE')" />
                   <BaseButton icon_type="confirm" :btn_text="$t('confirm')"        @onclick="On_Click('CONFIRM')" />
                   <BaseButton icon_type="cancel"  :btn_text="$t('cancel')"    @onclick="On_Click('UNCONFIRM')" />
            </div>
         </v-col>
      </v-row>

<v-row  align="center" >
  <v-col cols="12">
    <v-card v-resize="onResize">
      <DataGridView 
                  ref="dataGridLeft" 
                  :header="[  {  dataField: 'LOC_NM',            caption: this.$t('biz_place') , allowEditing: false },
                              {  dataField: 'YYYYMM',       caption: this.$t('month') , allowEditing: true ,dataType:'month',width:120,},
                              {  dataField: 'DATE_FROM',     caption: this.$t('from_date') , allowEditing: true  ,dataType:'date',width:120,}, 
                              {  dataField: 'DATE_TO',   caption: this.$t('to_date') , allowEditing: true  ,dataType:'date',width:120,},
                                                  
                              {  dataField: 'CONFIRM_YN',   caption: this.$t('confirm_yn') , allowEditing: false },
                           ]"
                  sel_procedure="CW_SEL_CS20050_1_NOCACHE" 
                  upd_procedure="CW_UPD_CS20050_2" 
                  :update_paras="['PK', 
                                  'TCO_COMPANY_PK', 
                                  'TCO_BUSPLACE_PK', 
                                  'YYYY', 
                                  'YYYYMM',  
                                  'DATE_FROM', 
                                  'DATE_TO'
                                  ]" 
                  :filter_paras="[this.selectedCompany, 
                                  this.selectedBiz, 
                                  this.selectYear, 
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
                case "CONFIRM": 
                    this.LST_PK = "";
                    var arrRowSelected =  this.$refs.dataGridLeft.getSelectRowsData();
                    for(var i = 0; i < arrRowSelected.length; i++){
                      this.LST_PK += arrRowSelected[i].PK + (i<(arrRowSelected.length-1) ? "," : "");
                    }
                    this.OnConfirm('CONFIRM');
                    this.$refs.dataGridLeft.loadData();
                    
                break;
                case "UNCONFIRM": 
                  this.LST_PK = "";
                    var arrRowSelected =  this.$refs.dataGridLeft.getSelectRowsData();
                    for(var i = 0; i < arrRowSelected.length; i++){
                      
                        this.LST_PK += arrRowSelected[i].PK + (i<(arrRowSelected.length-1) ? "," : "");
                     
                    }
                    this.OnCancel('UNCONFIRM');
                   this.$refs.dataGridLeft.loadData();
                   
                break;
             }
        }, 
        async OnConfirm(obj)
        {
            const dso = 
            { 
                type: "process",  
                updpro: "CW_PRO_CS20050_3_CONFIRM", 
                para: ["INSERT" ,this.selectedCompany_2, this.selectedBiz_2, this.LST_PK] 
            };  
            const result = await this._dsoCall(dso, "process", false);   
            var color_msg = result[0].STATUS == 'E'? "warning":"success";
            this.showNotification(  color_msg,  this.$t(result[0].ERROR_ID) +": "+ result[0].ERROR_NAME, "", 5000 ); 
            
        },
        async OnCancel(obj)
        {
            const dso = 
            { 
                type: "process",  
                updpro: "CW_PRO_CS20050_3_CANCEL", 
                para: ["INSERT" ,this.selectedCompany_2, this.selectedBiz_2, this.LST_PK] 
            };  
            const result = await this._dsoCall(dso, "process", false);   
            var color_msg = result[0].STATUS == 'E'? "warning":"success";
            this.showNotification(  color_msg,  this.$t(result[0].ERROR_ID) +": "+ result[0].ERROR_NAME, "", 5000 ); 
            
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
