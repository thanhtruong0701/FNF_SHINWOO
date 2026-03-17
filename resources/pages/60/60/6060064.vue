<template>
  <v-container fluid class="px-0 pt-0">
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-container fluid class="pt-0">
            <v-row dense>
              <v-col cols="3">
                    <v-select 
                    dense cache-items hide-details outlined 
                    item-value="PK" item-text="TEXT" :label="$t('company', 'common')" 
                    :items="companyList" v-model="selectedCompany"
                    class="white"
                    >
                  </v-select>
              </v-col>

            
              <v-col cols="2">
                  <date-control type="months" @returnValue="selectedMonth = $event"></date-control>
              </v-col>
             <v-col cols="6">
                <v-text-field
                  ref="txtPartnerID"
                  clearable
                  dense
                  hide-details
                  :label="$t('partner_id')"
                  @keypress.enter="search"
                  v-model="txtPartnerID"
                ></v-text-field>
              </v-col>
             
               <v-col cols="1">
                <v-btn
                  icon
                  tile
                  :color="currentTheme"
                  :disabled="isProcessing"
                  @click="onSearch"
                >
                  <v-icon>mdi-magnify</v-icon>
                </v-btn>
                <v-btn
                  icon
                  tile
                  color="success"
                  :disabled="isProcessing"
                  @click="onExportExcel"
                >
                  <v-icon>mdi-file-excel</v-icon>
                </v-btn>
              </v-col>
            </v-row>
             <partner-dialog  ref="partnerDialog"  @callBackData="mappingPartner"   ></partner-dialog>
          </v-container>
        </v-card>
      </v-col>      
    </v-row>    

    <v-row  align="center" >
      <v-col cols="12">
        <v-card v-resize="onResize">
            <DxDataGrid       ref="grid_RATE"  column-resizing-mode="widget" 
                              :allow-column-resizing="true" 
                              :data-source="dataList" 
                              :height="limitHeight" 
                              :show-borders="true" 
                              :show-row-lines="true"
                              :loadPanel="{ enabled: true, text: $t('is_loading', 'common') }"
                              @row-updated="onCellChanged"
                              @selection-changed="onSelectionChanged"
                              :columns="grdHeader"
                    >
                  <DxPaging :page-size="dataList.length" />
            <DxKeyboardNavigation :edit-on-key-press="true" />
            <DxSelection mode="single" v-if="true" />
          </DxDataGrid>
        </v-card>
      </v-col>
     
    </v-row>
  </v-container>  
</template> 






<script>

  import moment from "moment";
  
  export default {
    layout: 'default',
    middleaware: 'user',
    /*--------------- components ------------------------------*/
    components: 
      {    
          partnerDialog: () => import("@/components/dialog/PartnerDialog"),
          DateControl: () => import("@/components/control/DateControl")
      },
     /*--------------- data ------------------------------*/
     data: () => ({
          actionDialog:false,
          companyList:[],
          selectedMonth: '',
          selectedCompany: 'ALL',
          txtPartnerID: "",
                   
          dataList:[],
          selectList:[],
          beforeDataUpdate:[],

    }),
    
    /*--------------- created ------------------------------*/
    created() 
    {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.getCompanyList();
     
    },
    
    /*--------------- computed ------------------------------*/

    computed:
    {
        user: function()
        {
          return this.$store.getters["auth/user"];
        },
        /*-------------------------------------- */
        limitHeight() { 
          return this.windowHeight - 220
        },
        /*---------------------------------------- */
        grdHeader()
        {
            const self = this;
            let head1 = [];
             head1 = [
              {
                dataField: "NO_",
                caption: this.$t("no_")
               
              },
              
              {
                dataField: "PARTNER_ID",
                caption: this.$t("partner_id")
              },
              {
                dataField: "PARTNER_NAME",
                caption: this.$t("partner_name")
              },
              
              {
                dataField: "LAST_BEGIN",
                caption: this.$t("last_begin"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                }
              },
              {
                dataField: "LAST_COLLECT",
                caption: this.$t("last_collect"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                }
              },
              {
                dataField: "LAST_END",
                caption: this.$t("last_end"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                }
              },
              {
                dataField: "THIS_AR",
                caption: this.$t("this_ar"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                }
              },
              
              {
                dataField: "THIS_DISCOUNT",
                caption: this.$t("this_discount"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                }
              },
              {
                dataField: "THIS_NET_AMT",
                caption: this.$t("this_net_amt"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                }
              },
              {
                dataField: "THIS_VAT_AMT",
                caption: this.$t("this_vat_amt"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                }
              },
              {
                dataField: "THIS_TT_AMT",
                caption: this.$t("this_tt_amt"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                }
              },
               {
                dataField: "THIS_END_AMT",
                caption: this.$t("this_end_amt"),
                customizeText: function({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                }
              },
            ];
            return head1;
        },
    },
    
    /*--------------- watch ------------------------------*/

    watch:
    {
        selectedCompany(value)
        {
          if(value && this.isProcess== false)
          {
            this.isProcess= true;
            this.onSearch();
          }
        },
     
      
    },
     /*--------------- mounted ------------------------------*/

    mounted() {

    },
   
    /*---------------------- methods -------------------------*/
    methods: 
    {
          /*-------Get company list   ---------------*/
          async getCompanyList() 
          {
              const dso = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_COMPANY',
                para: [ this.user.PK ]
              }
              const result = await this._dsoCall(dso, 'select', false)
              if(result) {
                this.companyList = result;
                this.selectedCompany = this.companyList[0].PK;
              } else {
                this.companyList = [];
                this.selectedCompany = "";
              }
          },

          /*-------Search ---------------*/
          async onSearch() {
            const dso = {
              type: 'grid',
              selpro: 'ac_sel_6060064_1',
              para: [  
                      this.selectedCompany,
                      this.selectedMonth,
                      this.txtPartnerID
                     
                      
                    ]
            };
            this.dataList = await this._dsoCall(dso, "select", false);
          
          },
          /*-------openPartnerDialog ---------------*/
          openPartnerDialog() 
          {
              this.$refs.partnerDialog.dialogIsShow = true;
          },
          /*-------mappingPartner ---------------*/
          mappingPartner(item) 
          {
           
          },
          /*-------onExportExcel ---------------*/
          async onExportExcel() {
            try {
              const data_seach = [
                      this.selectedCompany,
                      this.selectedMonth,
                      this.txtPartnerID
              ];
              this.processingDialog = true;
              const res = await this.$axios.$get("/report/rpt6060064/report1", {
                responseType: "blob",
                params: {
                  proc: "ac_rpt_6060064_1",
                  para: data_seach
                }
              });
              //console.log(res);
              if (res) {
                this.processingDialog = false;
                this.showNotification(
                  "success",
                  this.$t("export_report_successful"),
                  "",
                  4000
                );
                /*let blob = new Blob([res], {
                  type:
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                });*/
               // let url = window.URL.createObjectURL(blob);
                //console.log(url)
                //window.open(url);
                var file_name = 'ac_rpt_6060064_1' + '' + this.user.USER_ID + '.xlsx'
                 this._ExcelSaveAs(res, file_name); 
              } else {
                this.processingDialog = false;
                this.showNotification(
                  "danger",
                  this.$t("fail_to_export_report"),
                  "",
                  4000
                );
              }
            } catch (e) {
        this.processingDialog = false;
        this.showNotification("danger", e.message, "", 4000);
      }
          },
          /*-------onSelectionChanged ---------------*/
 
          onSelectionChanged({ selectedRowKeys })
          {
            this.selectList = selectedRowKeys;
          },
          /*-------valueChanged ---------------*/

          valueChanged(e, colName, rowIndex) 
          {
            const newValue = e.value ? 'Y' : 'N'
            this.changeValue(newValue, colName, rowIndex, true)
          },

          /*-------changeValue ---------------*/
          changeValue(value, key, idx, isModified) 
          {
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
        /* onCellChanging(data)
        {
          this.beforeDataUpdate =  JSON.parse(JSON.stringify(data.oldData));
        }, */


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
