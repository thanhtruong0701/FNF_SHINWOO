<template>
<v-container fluid v-resize="onResize">
    <v-row align="center" justify="center">
        <v-col cols="2">
            <BaseDatePicker v-model="selectedMonth" month outlined default :label="$t('from_month')"></BaseDatePicker>
        </v-col>
         <v-col cols="2">
            <BaseDatePicker v-model="selectedMonth2" month outlined default :label="$t('to_month')"></BaseDatePicker>
        </v-col>       
            <v-col cols="2" class="py-1">
            <v-text-field
                clearable
                dense
                hide-details
                :label="$t('cnt')"
                v-model="txtCnt"
            ></v-text-field>
        </v-col>
        <v-col cols="6">
            <div class="d-flex align-center justify-end">
                <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="search" />
                <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('print')" @onclick="printReport" />
            </div>
        </v-col>
        <!-- vng-154 dvg add  @onRowPrepared= -->
        <v-col cols="12">
            <DataGridView select_mode="Single" ref="dataGrid" :max_height="700" sel_procedure="AC_SEL_ER00040_1_NJ" 
            :filter_paras="[selectedMonth,selectedMonth2,txtCnt]" 
            :header="headers"
            @onRowPrepared="onRowPrepared" /> 
        </v-col>
    </v-row>
</v-container>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",

    data() {
        return {
            // set it in here
            selectedMonth: "",
            selectedMonth: "",
            txtCnt: "20",
        };
    },

    created() {},

    computed: {
        user() {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return Math.floor(this.formContainerHeight );
        },
       headers() {
          return [
              {
                  dataField: 'MYRANK', 
                  caption: this.$t('type'), 
                  allowEditing: false, 
              },
              {
                  dataField: '', 
                  caption: this.$t('type10'), 
                  allowEditing: false, 
                  columns: [{
                      dataField: "PARTNER_NAME_10",
                      caption: this.$t('partner_name_10'),
                      allowEditing: false, 
                      alignment: "right", 
                      allowMerge: true
                  },
                  {
                      dataField: "AMT_10",
                      caption: this.$t('amt_10'),
                      allowEditing: false, 
                      alignment: "right", 
                      dataType: 'number',
                      formatFloat: 0 ,
                      summaryType: 'sum',
                      summaryOnTop: true                       
                  },
                  {
                      dataField: "RATIO_10",
                      caption: this.$t('ratio_10'),
                      allowEditing: false, 
                      alignment: "right", 
                      dataType: 'number',
                      formatFloat: 2 ,
                      summaryType: 'sum',
                      summaryOnTop: true                       
                  }  

              ]},
              {
                  dataField: '', 
                  caption: this.$t('type20'), 
                  allowEditing: false, 
                  columns: [{
                      dataField: "PARTNER_NAME_20",
                      caption: this.$t('partner_name_20'),
                      allowEditing: false, 
                      alignment: "right", 
                      allowMerge: true
                  },
                  {
                      dataField: "AMT_20",
                      caption: this.$t('amt_20'),
                      allowEditing: false, 
                      alignment: "right", 
                      dataType: 'number',
                      formatFloat: 0 ,
                      summaryType: 'sum',
                      summaryOnTop: true                       
                  },
                  {
                      dataField: "RATIO_20",
                      caption: this.$t('ratio_20'),
                      allowEditing: false, 
                      alignment: "right", 
                      dataType: 'number',
                      formatFloat: 2 ,
                      summaryType: 'sum',
                      summaryOnTop: true                       
                  }  

              ]},
              {
                  dataField: '', 
                  caption: this.$t('type30'), 
                  allowEditing: false, 
                  columns: [{
                      dataField: "PARTNER_NAME_30",
                      caption: this.$t('partner_name_30'),
                      alignment: "right", 
                      allowMerge: true
                  },
                  {
                      dataField: "AMT_30",
                      caption: this.$t('amt_30'),
                      allowEditing: false, 
                      alignment: "right", 
                      dataType: 'number',
                      formatFloat: 0 ,
                      summaryType: 'sum',
                      summaryOnTop: true                       
                  },
                  {
                      dataField: "RATIO_30",
                      caption: this.$t('ratio_30'),
                      allowEditing: false, 
                      alignment: "right", 
                      dataType: 'number',
                      formatFloat: 2 ,
                      summaryType: 'sum',
                      summaryOnTop: true                       
                  }  

              ]},
              {
                  dataField: '', 
                  caption: this.$t('type40'), 
                  allowEditing: false, 
                  columns: [{
                      dataField: "PARTNER_NAME_40",
                      caption: this.$t('partner_name_40'),
                      allowEditing: false, 
                      alignment: "right", 
                      allowMerge: true
                  },
                  {
                      dataField: "AMT_40",
                      caption: this.$t('amt_40'),
                      allowEditing: false, 
                      alignment: "right", 
                      dataType: 'number',
                      formatFloat: 0  ,
                      summaryType: 'sum',
                      summaryOnTop: true                      
                  },
                  {
                      dataField: "RATIO_40",
                      caption: this.$t('ratio_40'),
                      allowEditing: false, 
                      alignment: "right", 
                      dataType: 'number',
                      formatFloat: 2,
                      summaryType: 'sum',
                      summaryOnTop: true                    
                  }  

              ]} ,
               {
                  dataField: '', 
                  caption: this.$t('type_ttl'), 
                  allowEditing: false, 
                  columns: [{
                      dataField: "PARTNER_NAME_TTL",
                      caption: this.$t('partner_name_ttl'),
                      allowEditing: false, 
                      alignment: "right", 
                      allowMerge: true
                  },
                  {
                      dataField: "AMT_TTL",
                      caption: this.$t('amt_ttl'),
                      allowEditing: false, 
                      alignment: "right", 
                      dataType: 'number',
                      formatFloat: 0 ,
                      summaryType: 'sum',
                      summaryOnTop: true                       
                  },
                  {
                      dataField: "RATIO_TTL",
                      caption: this.$t('ratio_ttl'),
                      allowEditing: false, 
                      alignment: "right", 
                      dataType: 'number',
                      formatFloat: 2 ,
                      summaryType: 'sum',
                      summaryOnTop: true         
                  }  
              ]}                                                
          ]
      }
    },


    methods: {
        /* the function fill background color */
        onRowPrepared(e) {
            if (e.rowType === "data") {
                if (e.data.MYRANK == null) {
                    e.rowElement.style.fontWeight = "bold";
                    e.rowElement.style.background = "#ED8E7C";
                }
            }
        },
        async search() {
            this.$refs.dataGrid.loadData();
        },

        async printReport() {
            console.log("printReport");
            let today = new Date();
            var param = [{
                P_MONTH: this.selectedMonth,
                P_MONTH2: this.selectedMonth2,
                P_CNT: this.txtCnt
            }, ];
            // File name use for save as file
            var file_nm = "rpt_7050004" + "_" + this.user.USER_ID + ".xlsx";
            var url_path = "/report/rpt7050004/rpt7050004_01";
            try {
                const result = await this.$axios.$get(url_path, {responseType: "blob",params: {para: param},});
                this._ExcelSaveAs(result, file_nm);
            } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
            }
        },
    
}};
</script>
