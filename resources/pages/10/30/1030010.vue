<template>
  <v-container fluid class="px-0 pt-0" >
    <!-- PHAN TABS SE LAM SAU  -->
    <!-- <v-tabs background-color="cyan lighten-2"  dark>
      <v-tab key='0' href="#tab-0" >{{ $t('period_close') }}</v-tab>
      <v-tab key='1' href="#tab-1" >{{ $t('tax_table') }}</v-tab>
      <v-tab key='2' href="#tab-2" >{{ $t('salary_formula') }}</v-tab>

      <v-tab-item  key="0"  value="tab-0"  >
         
      </v-tab-item>

      <v-tab-item  key="1"  value="tab-1"  >
        qqqqqqqq
      </v-tab-item>

      <v-tab-item  key="2"  value="tab-2"  >
        wwwwwwwwww
      </v-tab-item>

    </v-tabs> -->


    <v-card>
     <v-row  align="center" >

       <v-col cols='12' lg='3' class="pl-4">
         <v-select 
         dense cache-items hide-details outlined 
         item-value="PK" item-text="TEXT" :label="$t('company')" 
         :items="companyList" v-model="selectedCompany"
         class="white"
         >
       </v-select>
     </v-col>

     <v-col cols='12' lg='6' >
      <v-row no-gutters>
        <v-col cols='12' lg='8' >
         <v-select 
         dense cache-items hide-details outlined 
         item-value="PK" item-text="TEXT"
         :label="$t('period')" 
         :items="periodList" v-model="selectPeriod"
         class="white"
         >
       </v-select>
     </v-col>
     <v-col cols='12' lg='4' class="pl-6" >
       <v-select 
       dense cache-items hide-details outlined 
       :label="$t('year')" 
       :items="yearList" v-model="selectYear"
       class="white"
       >
     </v-select>
   </v-col>
 </v-row>
</v-col>

<v-col lg="3" cols="12" class="text-right pr-4">

  <v-btn depressed small color="#74afcf" class='white--text' @click="onConfirmProcess('CLOSE')" width="65" >
    {{$t('close')}}
  </v-btn>

  <v-btn depressed small color="#74afcf" class='white--text' @click="onConfirmProcess('OPEN')" width="65" >
    {{$t('open')}}
  </v-btn>

  <v-btn depressed small color="#74afcf" class='white--text' @click="onConfirmProcess('CONFIRM')" width="65" >
    {{$t('confirm')}}
  </v-btn>

  <v-btn icon tile :color="currentTheme"  @click="onSave" >
    <v-icon>mdi-content-save</v-icon>
  </v-btn>

</v-col>


</v-row>

<v-row  align="center" >
  <v-col cols="12">
    <v-card v-resize="onResize">
      <DxDataGrid column-resizing-mode="widget" 
                          :allow-column-resizing="true" 
                          :data-source="dataList" 
                          :height="limitHeight" 
                          :show-borders="true" 
                          :show-row-lines="true"
                          :loadPanel="{ enabled: true, text: $t('is_loading') }"
                          key-expr="PK"
                          @row-updating="onCellChanging"
                          @row-updated="onCellChanged"
                          @selection-changed="onSelectionChanged"
                >

                <DxColumn data-field="COMPANY_NM" :allow-editing="false" :caption="$t('company')"></DxColumn>
                <DxColumn data-field="WORK_MON" :allow-editing="false" :caption="$t('month')" cell-template='month-template'></DxColumn>
                <DxColumn data-field="TIMES" :allow-editing="false" :caption="$t('times')"></DxColumn>
                <DxColumn :caption="$t('from_dt')" data-field="FROM_DT" data-type="date" ></DxColumn>
                <DxColumn :caption="$t('to_dt')" data-field="TO_DT" data-type="date" ></DxColumn>
                <DxColumn cell-template="yn-template" data-field="CLOSE_YN" :allow-editing="false" :caption="$t('close_yn')" data-type="boolean"></DxColumn>
                <DxColumn cell-template="yn-template" data-field="CONFIRM_YN" :allow-editing="false" :caption="$t('confirm_yn')" data-type="boolean"></DxColumn>
                <DxColumn data-field="PERIOD" :allow-editing="false" :caption="$t('period')"></DxColumn>

                <template #month-template="{ data }">
                  {{ data.value | formatMonthYear('YYYYMM', 'MM/YYYY') }}
                </template>

                <template #yn-template="{ data }">
                  <DxCheckBox :value="data.value === 'Y' ? true : false" @valueChanged="valueChanged($event, data.column.dataField, data.rowIndex)" />
                </template>

                <DxEditing  :allow-updating="true" start-edit-action="dblClick"  mode="cell" />
                <DxScrolling mode="infinite" />
                <DxSelection mode="single"/>
              </DxDataGrid>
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

      selectedCompany: 'ALL',
      activeTab: null,

      yearList:[],
      selectYear: '',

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
      this.getSalaryPeriod();
      this.selectYear = (new Date()).getFullYear();
      this.yearList = Array(this.currentYear - (this.currentYear - 20)).fill('').map((v, idx) => (this.currentYear + 10 ) - idx);
    },



    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 220 }
    },

    watch:{
      selectedCompany(value)
      {
        if(value && this.isProcess== false)
        {
          this.isProcess= true;
          this.onSearch();
        }
      },
      selectYear(value)
      {
        if(value && this.isProcess== false)
        {
          this.isProcess= true;
          this.onSearch();
        }
      },
      selectPeriod(value)
      {
        if(value && this.isProcess== false)
        {
          this.isProcess= true;
          this.onSearch();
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
      async getCompanyList() {
        const dso = {
          type: 'list',
          selpro: 'SYS_SEL_LIST_COMPANY',
          para: [ this.user.PK ]
        }
        const result = await this._dsoCall(dso, 'select', false)
        if(result) {
          this.companyList = result;
        } else {
          this.companyList = []
        }
      },

      async getSalaryPeriod() {
        const dso = {
          type: 'list',
          selpro: 'hr_sel_1030010_sal_period',
          para: [ this.user.TCO_COMPANY_PK ]
        }
        const result = await this._dsoCall(dso, 'select', false)
        if(result) {
          this.periodList = result;
        } else {
          this.periodList = []
        }
      },

      async onSearch() {
        const dso = {
          type: 'list',
          selpro: 'hr_sel_1030010_period_close',
          para: [ this.selectedCompany, this.selectPeriod,  this.selectYear ]
        }
        const result = await this._dsoCall(dso, 'select', false)
        if(result) {
          this.dataList = result;
          this.isProcess= false;
        } else {
          this.dataList = []
          this.isProcess= false;
        }

      },

      async onConfirmProcess(action) {
        if(action ==='CLOSE' || action === 'OPEN')
        {
          if( this.selectList.length <=0 )
          {
            return this.showNotification("danger", this.$t('alert_select'), "", 10000);
          }
        }

        this.actionProcess = action;

        let promise = Swal.fire({
          icon: 'question',
          title: this.$t('do_you_want_to' + '_' + action.toLowerCase()),
          showCancelButton: true,
          confirmButtonText: this.$t("yes"),
          cancelButtonText: this.$t("no")
        }).then((result) => {
          if (result.isConfirmed) {
            this.onProcess();
          }
        });

        await promise;
      },

      async onProcess()
      {

        if( this.actionProcess !== 'CONFIRM' )
        {
          this.selectList.forEach(x => {
            const dataIdx = this.dataList.findIndex(q => q.PK === x);
            this.dataList[dataIdx]._rowstatus = 'u';
            this.dataList[dataIdx].CLOSE_YN = this.actionProcess === 'CLOSE' ? 'Y' : 'N';
          });
        }
        else
        {
          this.dataList.forEach(x => {
            x._rowstatus = 'u';
          });
          
          this.onSave();

          return;
        }
        
        const   dso={
          type:'grid',
          selpro:'hr_sel_1030010_period_close',
          updpro:'hr_pro_1030010_period_close',
          para: [ this.selectedCompany, this.selectPeriod,  this.selectYear ],   //type array[]
          elname: [
                    'PK', 'WORK_MON', 'FROM_DT', 'TO_DT', "CLOSE_YN", 'KIND_OF_SALARY', 'TCO_COMPANY_PK', 'PERIOD'
            ],   //type array[]
          data: this.dataList,  //array json          
        }

        const result = await this._dsoCall(dso,'update',true)
        if(result) {
          this.dataList = result;
        } else {
         // this.dataDetail = [];
        }
      },

      async onSave()
      {
        
        const   dso={
          type:'grid',
          selpro:'hr_sel_1030010_period_close',
          updpro:'hr_upd_1030010_period_close',
          para: [ this.selectedCompany, this.selectPeriod,  this.selectYear ],   //type array[]
          elname: [
                    'PK', 'WORK_MON', 'FROM_DT', 'TO_DT', "CLOSE_YN", 'KIND_OF_SALARY', 'TCO_COMPANY_PK', 'PERIOD', "TIMES"
            ],   //type array[]
          data: this.dataList,  //array json          
        }

        const result = await this._dsoCall(dso,'update',true)
        if(result) {
          this.dataList = result;
        } else {
         // this.dataDetail = [];
        }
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
